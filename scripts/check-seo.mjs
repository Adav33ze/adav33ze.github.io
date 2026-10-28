import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const out = path.join(root, 'out')
const sitemap = await readFile(path.join(out, 'sitemap.xml'), 'utf8')
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
const portfolio = JSON.parse(await readFile(path.join(root, 'data/portfolio.json'), 'utf8'))
const blog = JSON.parse(await readFile(path.join(root, 'data/blog.json'), 'utf8'))
const { services } = JSON.parse(await readFile(path.join(root, 'data/services.json'), 'utf8'))
const expectedPaths = ['/', '/work/', '/about/', '/services/', '/blog/',
  ...services.map((service) => `/services/${service.slug}/`),
  ...portfolio.projects.map((project) => `/work/${project.slug}/`),
  ...blog.posts.map((post) => `/blog/${post.slug}/`),
]
const titles = new Set()
let imageCount = 0

const attr = (tag, name) => tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1]
const decode = (value) => value.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const meta = (html, name) => [...html.matchAll(/<meta\b[^>]*>/g)].map((match) => match[0]).find((tag) => attr(tag, 'name') === name || attr(tag, 'property') === name)
const fileForUrl = (url) => {
  const pathname = decodeURIComponent(new URL(url, 'https://www.adav33ze.com').pathname)
  return path.join(out, pathname, path.extname(pathname) ? '' : 'index.html')
}

assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap entries')
assert.deepEqual(new Set(urls), new Set(expectedPaths.map((pathname) => `https://www.adav33ze.com${pathname}`)), 'Sitemap does not match all published pages')

for (const url of urls) {
  assert(url.startsWith('https://www.adav33ze.com/'), `Wrong canonical host: ${url}`)
  assert(url.endsWith('/'), `Missing trailing slash: ${url}`)
  const html = await readFile(fileForUrl(url), 'utf8')
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]
  assert(title && !titles.has(title), `Missing or duplicate title: ${url}`)
  titles.add(title)
  assert.equal([...html.matchAll(/<h1(?:\s[^>]*)?>/g)].length, 1, `Expected one H1: ${url}`)
  const canonical = [...html.matchAll(/<link\b[^>]*>/g)].map((match) => match[0]).find((tag) => attr(tag, 'rel') === 'canonical')
  assert.equal(attr(canonical || '', 'href'), url, `Wrong canonical: ${url}`)
  for (const name of ['description', 'og:title', 'og:description', 'og:url', 'og:image', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    assert(attr(meta(html, name) || '', 'content'), `Missing ${name}: ${url}`)
  }
  assert.equal(attr(meta(html, 'og:url'), 'content'), url, `Wrong social URL: ${url}`)
  const socialImage = decode(attr(meta(html, 'og:image'), 'content'))
  if (new URL(socialImage).origin === 'https://www.adav33ze.com') await access(fileForUrl(socialImage))
  assert(!/noindex/.test(attr(meta(html, 'robots') || '', 'content') || ''), `Page is noindex: ${url}`)
  assert(!/<link\b[^>]*rel="stylesheet"/.test(html), `Blocking stylesheet: ${url}`)
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    JSON.parse(json)
  }
  assert(html.includes('application/ld+json'), `Missing structured data: ${url}`)
  assert(html.includes('G-BE97PH1MJE'), `Missing configured Analytics ID: ${url}`)
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => JSON.parse(match[1]))
  if (new URL(url).pathname.startsWith('/blog/') && url !== 'https://www.adav33ze.com/blog/') {
    assert(jsonLd.some((item) => item['@type'] === 'BlogPosting'), `Missing article schema: ${url}`)
  }
  if (new URL(url).pathname.startsWith('/work/') && url !== 'https://www.adav33ze.com/work/') {
    assert(jsonLd.some((item) => item['@type'] === 'CreativeWork'), `Missing project schema: ${url}`)
  }
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    imageCount++
    assert(attr(tag, 'alt')?.trim(), `Missing image description: ${url}`)
    assert(Number(attr(tag, 'width')) > 0 && Number(attr(tag, 'height')) > 0, `Missing image dimensions: ${url}`)
    const src = decode(attr(tag, 'src') || '')
    assert(src.endsWith('.webp'), `Unoptimized image: ${src}`)
    assert(attr(tag, 'srcSet') && attr(tag, 'sizes'), `Missing responsive image: ${src}`)
    await access(fileForUrl(src))
    for (const variant of attr(tag, 'srcSet').split(', ')) await access(fileForUrl(variant.split(' ')[0]))
  }
  for (const [tag] of html.matchAll(/<a\b[^>]*>/g)) {
    const href = decode(attr(tag, 'href') || '')
    if (href.startsWith('/') && !href.startsWith('//')) await access(fileForUrl(href))
  }
}

const missing = await readFile(path.join(out, '404.html'), 'utf8')
assert(missing.includes('This page is out of the picture.'), 'Missing custom 404')
assert(/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/.test(missing), '404 must be noindex')
assert(!missing.includes('rel="canonical"'), '404 must not inherit the home canonical')
const robots = await readFile(path.join(out, 'robots.txt'), 'utf8')
assert(robots.includes('Sitemap: https://www.adav33ze.com/sitemap.xml'), 'Wrong robots sitemap')

assert.equal(new Set(services.map((service) => service.slug)).size, services.length, 'Duplicate service page names')
for (const entry of services) {
  const servicePath = `/services/${entry.slug}/`
  const html = await readFile(fileForUrl(servicePath), 'utf8')
  const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap((match) => JSON.parse(match[1]))
  const service = schema.find((item) => item['@type'] === 'Service')
  assert.equal(service?.url, `https://www.adav33ze.com${servicePath}`, `Wrong service URL: ${entry.title}`)
  assert.equal(service?.name, entry.title, `Wrong service name: ${entry.title}`)
  assert.equal(service?.provider?.['@id'], 'https://www.adav33ze.com/#abdulrahman', `Missing provider: ${entry.title}`)
  assert(schema.some((item) => item['@type'] === 'BreadcrumbList'), `Missing breadcrumbs: ${entry.title}`)
  for (const pathname of ['/', '/services/', '/about/']) {
    const overview = await readFile(fileForUrl(pathname), 'utf8')
    assert(overview.includes(`href="${servicePath}"`), `${entry.title} is not discoverable from ${pathname}`)
  }
  assert(html.includes('href="/services/"'), `Missing directory return link: ${entry.title}`)
  for (const slug of entry.projectSlugs ?? []) assert(portfolio.projects.some((project) => project.slug === slug), `Unknown related project: ${slug}`)
}

const directory = await readFile(fileForUrl('/services/'), 'utf8')
assert(!/class="[^"]*\bpricing-card\b/.test(directory), 'Rendering prices must be on the visualisation detail page')
const visualisation = await readFile(fileForUrl('/services/3d-visualisation/'), 'utf8')
assert(visualisation.includes('id="pricing"'), 'Missing rendering package anchor')
const renderingPackages = JSON.parse(await readFile(path.join(root, 'data/rendering-packages.json'), 'utf8'))
assert.equal([...visualisation.matchAll(/class="pricing-card\s/g)].length, renderingPackages.categories.reduce((total, category) => total + category.tiers.length, 0), 'Missing rendering packages')
const renderingText = visualisation.replace(/<!--[\s\S]*?-->/g, '')
for (const category of renderingPackages.categories) {
  for (const tier of category.tiers) assert(renderingText.includes(`$${tier.price} USD`), `Missing rendering price: ${category.label} ${tier.name}`)
}

for (const pathname of ['/', '/services/', '/about/', ...services.map((service) => `/services/${service.slug}/`)]) {
  const html = await readFile(fileForUrl(pathname), 'utf8')
  const visibleHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
  assert(!/\u2014|&mdash;|&#0*8212;|&#x0*2014;/i.test(visibleHtml), `Em dash in page copy or metadata: ${pathname}`)
}
console.log(`SEO checks passed: ${urls.length} indexable pages, ${imageCount} responsive images, internal links, social metadata, JSON-LD, sitemap/robots, Analytics configuration and custom 404.`)
