import Link from 'next/link'
import NavBar from '../../components/NavBar'
import blogData from '../../../data/blog.json'
import ReactMarkdown from 'react-markdown'
import { notFound } from 'next/navigation'
import StructuredData from '../../components/StructuredData'
import SheetHeader from '../../components/SheetHeader'
import { SHEETS, postNote } from '../../../lib/sheets'
import { pageMetadata, canonicalUrl, siteUrl, breadcrumbs } from '../../../lib/seo'

interface PageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

const sortedPosts = [...blogData.posts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
)

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
  })
}

export async function generateStaticParams() {
  return sortedPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const post = sortedPosts.find((p) => p.slug === slug)
  if (!post) notFound()
  return pageMetadata({
    title: post.title, description: post.excerpt,
    path: `/blog/${slug}`, publishedTime: new Date(post.date).toISOString(),
  })
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = sortedPosts.find((p) => p.slug === slug)
  const postIndex = sortedPosts.findIndex((p) => p.slug === slug)
  const prevPost = postIndex > 0 ? sortedPosts[postIndex - 1] : null
  const nextPost = postIndex < sortedPosts.length - 1 ? sortedPosts[postIndex + 1] : null

  if (!post) {
    notFound()
  }

  return (
    <div className="site-shell article-shell">
      <StructuredData data={[
        {
          '@context': 'https://schema.org', '@type': 'BlogPosting',
          '@id': `${canonicalUrl(`/blog/${slug}`)}#article`,
          headline: post.title, description: post.excerpt,
          datePublished: new Date(post.date).toISOString(),
          author: { '@id': `${siteUrl}/#abdulrahman`, '@type': 'Person', name: 'Abdulrahman', url: canonicalUrl('/about') },
          mainEntityOfPage: canonicalUrl(`/blog/${slug}`),
          inLanguage: 'en',
        },
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Journal', path: '/blog' }, { name: post.title, path: `/blog/${slug}` }]),
      ]} />
      {/* NAV */}
      <NavBar />

      <main id="main" tabIndex={-1}>

      {/* ARTICLE */}
      <article className="pt-40 md:pt-52 pb-28 md:pb-40 px-6 md:px-12">
        <header className="max-w-5xl mx-auto mb-20 md:mb-28 pb-12 md:pb-16 border-b border-zinc-200">
          <h1 className="font-display text-3xl md:text-6xl font-light tracking-tight leading-tight">
            {post.title}
          </h1>
          <SheetHeader
            sheet={SHEETS.journal}
            title={postNote(postIndex, sortedPosts.length)}
            titleAs="div"
            className="page-sheet"
            cells={[{ label: 'Published', value: formatDate(post.date) }]}
            link={{ href: '/blog', label: 'All posts' }}
          />
        </header>

        <div className="article-prose max-w-3xl mx-auto prose prose-zinc prose-sm md:prose-base prose-headings:font-display prose-headings:font-light prose-headings:tracking-[-.025em] prose-p:font-light prose-p:leading-relaxed prose-p:text-zinc-600 prose-strong:text-black prose-a:text-black">
          <ReactMarkdown>{post.body}</ReactMarkdown>
        </div>
      </article>

      {/* PREV / NEXT */}
      <nav aria-label="More posts" className="editorial-rule border-t px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            {prevPost && (
              <Link href={`/blog/${prevPost.slug}`} className="group flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-zinc-400 group-hover:text-black transition-colors">← Previous</span>
                <span className="font-display text-xl font-light group-hover:opacity-60 transition-opacity">{prevPost.title}</span>
              </Link>
            )}
          </div>
          <div className="md:text-right">
            {nextPost && (
              <Link href={`/blog/${nextPost.slug}`} className="group flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-zinc-400 group-hover:text-black transition-colors">Next →</span>
                <span className="font-display text-xl font-light group-hover:opacity-60 transition-opacity">{nextPost.title}</span>
              </Link>
            )}
          </div>
        </div>
      </nav>

      </main>

      {/* FOOTER */}
      <footer className="site-footer bg-black text-zinc-500 text-[10px] uppercase tracking-widest py-10 px-6 md:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
          <p>© 2026 Abdulrahman. All rights reserved.</p>
          <Link href="/blog" className="hover:text-white transition-colors">Back to Journal</Link>
        </div>
      </footer>
    </div>
  )
}
