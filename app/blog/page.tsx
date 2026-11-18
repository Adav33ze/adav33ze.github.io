import Link from 'next/link'
import NavBar from '../components/NavBar'
import SheetHeader from '../components/SheetHeader'
import { SHEETS, pad2, postSheet } from '../../lib/sheets'
import blogData from '../../data/blog.json'
import { pageMetadata } from '../../lib/seo'

export const metadata = pageMetadata({
  path: '/blog',
  title: 'Architecture & Interior Design Journal | Abdulrahman',
  description: 'Notes on architecture, interior design, and the built environment from Abdulrahman, based in Abuja, Nigeria.',
})

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
  })
}

export default function BlogPage() {
  const posts = [...blogData.posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="site-shell">
      {/* NAV */}
      <NavBar forceLight />

      {/* HEADER */}
      <header data-motion-section className="page-header pt-40 md:pt-52 pb-20 md:pb-28 px-6 md:px-12 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-4xl md:text-7xl font-light tracking-tight max-w-2xl">
            Writing on Space & Construction
          </h1>
          <SheetHeader
            sheet={SHEETS.journal}
            title="Journal"
            titleAs="div"
            className="page-sheet"
            cells={[
              { label: 'Posts', value: pad2(posts.length) },
              ...(posts[0] ? [{ label: 'Latest', value: formatDate(posts[0].date) }] : []),
            ]}
          />
        </div>
      </header>

      {/* POSTS LIST */}
      <main id="main" tabIndex={-1} data-motion-section className="editorial-section editorial-section--bone px-6 md:px-12 py-12 md:py-24">
        <div className="max-w-7xl mx-auto">
        {posts.map((post, index) => (
          <Link
            prefetch={false}
            key={post.slug}
            href={`/blog/${post.slug}`}
            data-motion-card
            className="group editorial-rule flex flex-col md:flex-row md:items-start md:gap-16 py-12 md:py-16 border-b transition-colors"
          >
            <div className="flex md:flex-col gap-6 md:gap-2 mb-4 md:mb-0 md:w-40 shrink-0">
              <span className="text-xs text-zinc-300 font-light tabular-nums">
                {postSheet(index, posts.length)}
              </span>
              <span className="text-xs uppercase tracking-widest text-zinc-400">
                {formatDate(post.date)}
              </span>
            </div>
            <div className="flex-1 max-w-2xl">
              <h2 className="font-display text-3xl md:text-5xl leading-[.96] font-light tracking-tight text-black mb-4 group-hover:translate-x-3 transition-transform duration-500 ease-out">
                {post.title}
              </h2>
              <p className="font-body text-sm font-light text-zinc-500 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
            <div className="hidden md:flex items-center self-center ml-auto pl-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-xs uppercase tracking-widest text-zinc-400">Read →</span>
            </div>
          </Link>
        ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="site-footer bg-black text-zinc-500 text-[10px] uppercase tracking-widest py-10 px-6 md:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
          <p>© 2026 Abdulrahman. All rights reserved.</p>
          <Link href="/" className="hover:text-white transition-colors">Back to Home</Link>
        </div>
      </footer>
    </div>
  )
}
