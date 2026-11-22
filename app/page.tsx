import Link from 'next/link'
import NavBar from './components/NavBar'
import ServiceList from './components/ServiceList'
import ContactButton from './components/ContactButton'
import SheetHeader, { SheetTag } from './components/SheetHeader'
import { SHEETS, pad2, projectSheet } from '../lib/sheets'
import { services } from '../lib/services'
import portfolioData from '../data/portfolio.json'
import blogData from '../data/blog.json'
import heroData from '../data/hero.json'
import profileData from '../data/profile.json'
import testimonialsData from '../data/testimonials.json'
import { contact } from '../lib/contact'
import { imageAttributes, publicMediaPath } from '../lib/media'
import ResponsiveImage from './components/ResponsiveImage'
import FeaturedProjects from './components/FeaturedProjects'
import HeroVideo from './components/HeroVideo'
import { pageMetadata, defaultTitle, defaultDescription } from '../lib/seo'

export const metadata = pageMetadata({ title: defaultTitle, description: defaultDescription, path: '/' })

// Shape of hero.json as managed through the CMS (data/hero.json).
// Fields are optional here because the CMS does not guarantee every
// field will be present on every save — treat this as untrusted input.
interface HeroData {
  mode: 'single' | 'slideshow' | 'video'
  image: string
  video?: string
  videoPoster?: string
  alt: string
  slides: { image: string; alt: string }[]
  headline?: string
  subheadline?: string
  body?: string
  location?: string
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
  })
}

export default function Home() {
  const projects = portfolioData.projects
  const posts = [...blogData.posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
  const testimonials = testimonialsData.testimonials

  // Defensive hero parsing: if the CMS ever saves hero.json without a
  // `mode` (or with any other field missing), fall back to sane
  // defaults instead of failing the production build or crashing at
  // runtime. Never trust CMS-managed JSON to fully match the interface.
  const rawHero = heroData as Partial<HeroData>
  const hero: HeroData = {
    mode: rawHero.mode ?? 'single',
    image: rawHero.image ?? '',
    alt: rawHero.alt ?? '',
    slides: rawHero.slides ?? [],
    video: rawHero.video,
    videoPoster: rawHero.videoPoster,
    headline: rawHero.headline,
    subheadline: rawHero.subheadline,
    body: rawHero.body,
    location: rawHero.location,
  }

  const isSlideshow = hero.mode === 'slideshow' && hero.slides.length > 1
  const isVideo = hero.mode === 'video' && Boolean(hero.video)

  return (
    <div className="site-shell">

      {/* NAV */}
      <NavBar />

      <main id="main" tabIndex={-1}>

      <section className="studio-cover" aria-labelledby="practice-name">
        <div className="studio-intro">
          <div>
            <h1 id="practice-name">
              {hero.headline || 'adavize'}
              <span className="sr-only">: Architecture, Interiors &amp; Real Estate Consultancy in Abuja, Nigeria</span>
            </h1>
            <p className="studio-definition"><span>/ˌɑːdɑːˈviːzeɪ/</span> {hero.subheadline || 'bringer of fortune.'}</p>
          </div>
          <div className="studio-summary">
            <p>Architecture, interiors<br />&amp; real estate consultancy.</p>
            <span>{hero.location || 'Abuja, Nigeria'}</span>
            {hero.body && <p>{hero.body}</p>}
            <Link href="/work/" className="studio-work-link">Explore the projects <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="studio-film">
          {isVideo ? (
            <HeroVideo src={publicMediaPath(hero.video)} poster={hero.videoPoster || hero.image} alt={hero.alt} />
          ) : isSlideshow ? (
            /* SLIDESHOW HERO */
            <>
              {hero.slides.map((slide, i) => (
                <ResponsiveImage
                  key={i}
                  src={publicMediaPath(slide.image)}
                  alt={slide.alt}
                  sizes="100vw"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  data-slide={i}
                  className={`cover-media absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 hero-slide ${i === 0 ? 'hero-slide--active' : 'opacity-0'}`}
                />
              ))}
              {/* Slideshow dots */}
              <div className="absolute bottom-8 right-6 md:right-12 z-10 flex gap-2">
                {hero.slides.map((_, i) => (
                  <button
                    key={i}
                    data-dot={i}
                    aria-label={`Slide ${i + 1}`}
                    className={`hero-dot w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === 0 ? 'bg-white' : 'bg-white/30'}`}
                  />
                ))}
              </div>
              <script dangerouslySetInnerHTML={{ __html: `
                (function() {
                  var slides = document.querySelectorAll('.hero-slide');
                  var dots = document.querySelectorAll('.hero-dot');
                  var current = 0;
                  function goTo(n) {
                    slides[current].style.opacity = '0';
                    dots[current].style.background = 'rgba(255,255,255,0.3)';
                    current = n;
                    slides[current].style.opacity = '0.8';
                    dots[current].style.background = 'white';
                  }
                  dots.forEach(function(dot, i) {
                    dot.addEventListener('click', function() { goTo(i); });
                  });
                  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(function() {
                    goTo((current + 1) % slides.length);
                  }, 5000);
                })();
              `}} />
            </>
          ) : (
            /* SINGLE IMAGE HERO */
            <ResponsiveImage
              src={publicMediaPath(hero.image)}
              alt={hero.alt}
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              className="cover-media absolute inset-0 w-full h-full object-cover"
            />
          )}
        </div>
      </section>

      {/* SELECTED WORK */}
      <section id="work" data-motion-section className="project-showcase editorial-section editorial-section--bone px-6 md:px-12">
        <SheetHeader
          sheet={SHEETS.work}
          title="Selected work"
          cells={[{ label: 'Featured', value: `${pad2(Math.min(projects.length, 4))} of ${pad2(projects.length)}` }]}
          link={{ href: '/work', label: 'View all' }}
        />

        <FeaturedProjects
          projects={projects.map((project: any) => ({
            slug: project.slug,
            title: project.title,
            category: project.category,
            location: project.location,
            description: project.description,
            sheet: projectSheet(project.slug),
            alt: project.alt_text,
            image: imageAttributes(publicMediaPath(project.image)),
          }))}
        />

        <div className="project-showcase__footer editorial-rule border-t">
          <Link
            prefetch={false}
            href="/work"
            className="project-showcase__archive-link"
          >
            <span>Explore the complete archive</span>
            <span aria-hidden="true">{String(projects.length).padStart(2, '0')} projects</span>
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" aria-labelledby="home-services-title" data-motion-section className="editorial-section py-20 md:py-28 px-6 md:px-12 border-b">
        <div className="max-w-7xl mx-auto">
          <SheetHeader
            sheet={SHEETS.services}
            title="Services"
            titleId="home-services-title"
            cells={[
              { label: 'Scope', value: 'Design, development advice, and project delivery' },
              { label: 'Items', value: pad2(services.length) },
            ]}
            link={{ href: '/services/', label: 'All services' }}
          />
          <ServiceList numbered />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" data-motion-section className="editorial-section--ink py-32 md:py-44 px-6 md:px-12 border-t">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 max-w-2xl">
            <SheetTag sheet={SHEETS.about} tone="ink" />
            <h2 className="section-title font-display text-4xl md:text-6xl font-light mb-10 leading-[.98] text-[#fbf9f4]">
              A decade of shaping spaces from concept to construction.
            </h2>
            <div className="space-y-5 text-[#bcb8ad] font-light leading-relaxed text-sm md:text-base max-w-xl">
              <p>
                I'm Abdulrahman, an Architect and Interior Designer with over ten years of
                experience leading residential, hospitality, and institutional projects across
                Nigeria and internationally.
              </p>
              <p>
                As Project Operations Manager at Fazab International Limited, I oversee projects
                from inception to handover. That experience in design, construction, and project
                management also informs my real estate and development consultancy.
              </p>
              <p>Based in Abuja. Available for projects across Nigeria and beyond.</p>
            </div>
            <div className="mt-12 flex gap-6 flex-wrap">
              <Link
                prefetch={false}
                href="/about"
                className="text-link text-xs uppercase tracking-widest text-[#fbf9f4]"
              >
                Full Profile →
              </Link>
              <ContactButton />
            </div>
          </div>
          <div className="lg:col-span-5 w-full flex justify-end">
            <div data-motion-slide className="relative aspect-[4/5] w-full max-w-md bg-zinc-800 overflow-hidden">
              <ResponsiveImage
                src={publicMediaPath(profileData.image)}
                alt={profileData.alt}
                sizes="(max-width: 495px) calc(100vw - 48px), 448px"
                className="w-full h-full object-cover object-center saturate-[.72] contrast-[1.04] hover:saturate-100 hover:scale-[1.025] transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      {testimonials && testimonials.length > 0 && (
        <section data-motion-section className="editorial-section py-28 md:py-36 px-6 md:px-12 border-t">
          <div className="mb-16 md:mb-24">
            <SheetHeader
              sheet={SHEETS.clients}
              title="What they say"
              cells={[{ label: 'Clients', value: pad2(testimonials.length) }]}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {testimonials.map((t: any, i: number) => (
              <div key={i} data-motion-card className="editorial-rule flex flex-col justify-between border-t pt-8 md:pt-10">
                <blockquote className="font-display text-2xl md:text-4xl font-light leading-[1.14] text-zinc-800 mb-10 max-w-2xl">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-sm font-normal text-black">{t.name}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">{t.title}</p>
                  </div>
                  <span className="text-xs uppercase tracking-widest text-zinc-300">{t.year}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* JOURNAL PREVIEW */}
      {posts && posts.length > 0 && (
        <section data-motion-section className="editorial-section editorial-section--bone py-28 md:py-36 px-6 md:px-12 border-t">
          <div className="mb-12">
            <SheetHeader
              sheet={SHEETS.journal}
              title="Journal"
              cells={[{ label: 'Posts', value: pad2(posts.length) }]}
              link={{ href: '/blog', label: 'All posts' }}
            />
          </div>
          <div className="divide-y divide-zinc-100">
            {posts.slice(0, 2).map((post: any) => (
              <Link
                prefetch={false}
                key={post.slug}
                href={`/blog/${post.slug}`}
                data-motion-card
                className="group flex flex-col md:flex-row md:items-start md:gap-16 py-10 md:py-12 transition-colors"
              >
                <span className="text-xs uppercase tracking-widest text-zinc-400 md:w-32 shrink-0 mb-2 md:mb-0">
                  {formatDate(post.date)}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-2xl md:text-4xl leading-none font-light mb-3 group-hover:translate-x-2 transition-transform duration-500 ease-out">
                    {post.title}
                  </h3>
                  <p className="text-sm text-zinc-500 font-light">{post.excerpt}</p>
                </div>
                <span className="hidden md:block text-xs uppercase tracking-widest text-zinc-300 group-hover:text-zinc-500 transition-colors self-center ml-8">
                  Read →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      </main>

      {/* FOOTER — FIX: stacks vertically on mobile */}
      <footer className="site-footer bg-black text-zinc-500 text-[10px] uppercase tracking-widest py-10 px-6 md:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
          <p>© 2026 Abdulrahman. All rights reserved.</p>
          <div className="flex flex-col gap-3 md:flex-row md:gap-6 md:items-center">
            <span className="text-zinc-600">Available for projects across Nigeria and beyond</span>
            <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">
              {contact.email}
            </a>
            <a
              href={`https://wa.me/${contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              WhatsApp →
            </a>
          </div>
        </div>
      </footer>

    </div>
  )
}
