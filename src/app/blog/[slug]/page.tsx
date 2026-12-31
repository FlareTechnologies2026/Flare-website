import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { marked } from 'marked'
import { getPostBySlug, getPosts } from '@/lib/blogStore'
import CtaBand from '@/components/CtaBand'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.metaTitle || post.title,
    description: post.metaDesc || post.excerpt,
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDesc || post.excerpt,
      images: [post.ogImage || post.coverImage || '/assets/og-image.png'],
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle || post.title,
      description: post.metaDesc || post.excerpt,
      images: [post.ogImage || post.coverImage || '/assets/og-image.png'],
    },
    alternates: {
      canonical: `https://www.flaretechnologies.in/blog/${slug}/`,
    },
  }
}

// Render markdown or plain text to clean HTML
function renderContent(text: string): string {
  if (!text) return ''
  // Use marked to parse markdown
  const html = marked.parse(text, { async: false }) as string
  return html
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post || !post.published) notFound()

  // Safety: blocks may be null/undefined if the DB row is old
  const blocks = post.blocks || []

  return (
    <>
      <article>
        {/* Hero - with cover image as background if available */}
        <section
          className="blog-hero"
          style={post.coverImage ? {
            background: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${post.coverImage}) center/cover no-repeat`,
            color: '#fff',
          } : {}}
        >
          <div className="wrap" style={{ maxWidth: 800, paddingTop: '4rem', paddingBottom: '4rem' }}>
            <p className="blog-meta" style={{ marginBottom: '1rem', color: post.coverImage ? 'rgba(255,255,255,0.8)' : undefined }}>
              <span className="blog-tag" style={post.coverImage ? { background: 'rgba(255,255,255,0.2)', color: '#fff' } : undefined}>{post.category}</span>
              <span>{new Date(post.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span>·</span>
              <span>
                By{' '}
                {post.authorLinkedIn ? (
                  <a href={post.authorLinkedIn} target="_blank" rel="noopener noreferrer"
                    style={{ color: 'inherit', textDecoration: 'underline' }}>{post.author}</a>
                ) : post.author}
              </span>
            </p>
            <h1 style={{ maxWidth: '100%', color: post.coverImage ? '#fff' : undefined }}>{post.title}</h1>
            <p className="lead" style={{ color: post.coverImage ? 'rgba(255,255,255,0.88)' : undefined }}>{post.excerpt}</p>
          </div>
        </section>

        {/* Content */}
        <section className="section">
          <div className="wrap" style={{ maxWidth: 780 }}>

            {/* Section blocks */}
            {blocks.filter(b => b.type === 'section').length > 0 && (
              blocks.filter(b => b.type === 'section').map((block, i) => {
                if (block.type !== 'section') return null
                return (
                  <div key={i} style={{ marginBottom: '2.5rem' }}>
                    {block.heading && <h2 className="blog-section-heading">{block.heading}</h2>}
                    <div
                      className="blog-body"
                      dangerouslySetInnerHTML={{ __html: renderContent(block.body) }}
                    />
                  </div>
                )
              })
            )}

            {/* FAQ blocks */}
            {blocks.filter(b => b.type === 'faq').length > 0 && (
              <div className="blog-faq-section">
                <h2 className="blog-section-heading">Frequently Asked Questions</h2>
                <div className="blog-faq-list">
                  {blocks.filter(b => b.type === 'faq').map((block, i) => {
                    if (block.type !== 'faq') return null
                    return (
                      <div key={i} className="blog-faq-item">
                        <h3 className="blog-faq-q">
                          <span className="blog-faq-num">{i + 1}</span>
                          {block.question}
                        </h3>
                        <div
                          className="blog-body blog-faq-a"
                          dangerouslySetInnerHTML={{ __html: renderContent(block.answer) }}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="blog-author" style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--ink-100)' }}>
              <p className="blog-author-name">
                Written by{' '}
                <strong>{post.author}</strong>
                {post.authorLinkedIn && (
                  <a href={post.authorLinkedIn} target="_blank" rel="noopener noreferrer" className="blog-author-li-btn" aria-label="LinkedIn profile">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{verticalAlign:'middle',marginLeft:8}}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                )}
              </p>
            </div>

            <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--ink-100)' }}>
              <Link href="/blog/" className="btn btn-outline">← Back to blog</Link>
            </div>
          </div>
        </section>
      </article>
      <CtaBand />
    </>
  )
}

export async function generateStaticParams() {
  const posts = await getPosts(true)
  return posts.map(p => ({ slug: p.slug }))
}

export const dynamicParams = true
