import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { marked } from 'marked'
import { getPostBySlug, getPosts } from '@/lib/blogStore'
import CtaBand from '@/components/CtaBand'

export const dynamic = 'force-dynamic'

const SITE = 'https://www.flaretechnologies.in'

// Maps blog category to relevant Flare service pages for internal linking
const CATEGORY_LINKS: Record<string, { label: string; href: string }[]> = {
  'B2B Marketing': [
    { label: 'B2B Lead Generation Agency', href: '/b2b-lead-generation-agency/' },
    { label: 'Demand Generation', href: '/demand-generation-agency/' },
    { label: 'LinkedIn Marketing Agency', href: '/linkedin-marketing-agency/' },
  ],
  'Lead Generation': [
    { label: 'B2B Lead Generation Agency', href: '/b2b-lead-generation-agency/' },
    { label: 'LinkedIn Lead Generation', href: '/linkedin-lead-generation/' },
    { label: 'Appointment Setting', href: '/appointment-setting/' },
  ],
  'LinkedIn': [
    { label: 'LinkedIn Lead Generation', href: '/linkedin-lead-generation/' },
    { label: 'LinkedIn Marketing Agency', href: '/linkedin-marketing-agency/' },
    { label: 'Founder Personal Branding', href: '/founder-personal-branding/' },
  ],
  'SEO': [
    { label: 'SEO, AEO & GEO Services', href: '/seo-aeo-geo/' },
    { label: 'B2B Technical Marketing', href: '/b2b-technical-marketing/' },
    { label: 'Demand Generation', href: '/demand-generation-agency/' },
  ],
  'Sales': [
    { label: 'Sales Consulting', href: '/sales-consulting/' },
    { label: 'Sales Training', href: '/sales-training/' },
    { label: 'Outsourced Sales Team', href: '/outsourced-sales-team/' },
  ],
  'B2B Sales': [
    { label: 'Sales Consulting', href: '/sales-consulting/' },
    { label: 'Appointment Setting', href: '/appointment-setting/' },
    { label: 'B2B Lead Generation Agency', href: '/b2b-lead-generation-agency/' },
  ],
  'Custom Development': [
    { label: 'Custom Software Development', href: '/custom-development/' },
    { label: 'MVP Development', href: '/custom-development/mvp-development/' },
    { label: 'AI Automation', href: '/custom-development/ai-automation/' },
  ],
  'Social Media': [
    { label: 'Social Media Management', href: '/social-media-management/' },
    { label: 'Founder Personal Branding', href: '/founder-personal-branding/' },
    { label: 'LinkedIn Marketing Agency', href: '/linkedin-marketing-agency/' },
  ],
  'Paid Ads': [
    { label: 'Paid Ads', href: '/paid-ads/' },
    { label: 'Google Ads', href: '/paid-ads/google-ads/' },
    { label: 'LinkedIn Lead Generation', href: '/linkedin-lead-generation/' },
  ],
}

// Fallback links shown when category doesn't match
const DEFAULT_LINKS = [
  { label: 'B2B Lead Generation Agency', href: '/b2b-lead-generation-agency/' },
  { label: 'Growth System', href: '/growth-system/' },
  { label: 'Case Studies', href: '/case-studies/' },
]

function getInternalLinks(category: string) {
  // Try exact match first, then partial match
  if (CATEGORY_LINKS[category]) return CATEGORY_LINKS[category]
  const key = Object.keys(CATEGORY_LINKS).find(k =>
    category.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(category.toLowerCase())
  )
  return key ? CATEGORY_LINKS[key] : DEFAULT_LINKS
}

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
    robots: { index: true, follow: true },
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
      canonical: `${SITE}/blog/${slug}/`,
    },
  }
}

function renderContent(text: string): string {
  if (!text) return ''
  return marked.parse(text, { async: false }) as string
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post || !post.published) notFound()

  const blocks = post.blocks || []

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDesc || post.excerpt,
    image: post.ogImage || post.coverImage || `${SITE}/assets/og-image.png`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author,
      ...(post.authorLinkedIn ? { url: post.authorLinkedIn } : {}),
    },
    publisher: {
      '@type': 'Organization',
      name: 'Flare Technologies',
      url: SITE,
      logo: { '@type': 'ImageObject', url: `${SITE}/assets/flare-logo.webp` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE}/blog/${slug}/` },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog/` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE}/blog/${slug}/` },
    ],
  }

  const faqBlocks = blocks.filter(b => b.type === 'faq')
  const faqSchema = faqBlocks.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqBlocks.map(b => b.type === 'faq' ? ({
      '@type': 'Question',
      name: b.question,
      acceptedAnswer: { '@type': 'Answer', text: b.answer },
    }) : null).filter(Boolean),
  } : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <article>
        {/* Hero */}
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
              {post.updatedAt && (
                <span style={{ fontSize: 12, opacity: 0.75 }}>· Updated {new Date(post.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              )}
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

            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: 'var(--ink-500)', marginBottom: '2rem' }}>
              <Link href="/" style={{ color: 'var(--ink-500)' }}>Home</Link>
              {' / '}
              <Link href="/blog/" style={{ color: 'var(--ink-500)' }}>Blog</Link>
              {' / '}
              <span>{post.title}</span>
            </nav>

            {/* Section blocks */}
            {blocks.filter(b => b.type === 'section').length > 0 && (
              blocks.filter(b => b.type === 'section').map((block, i) => {
                if (block.type !== 'section') return null
                return (
                  <div key={i} style={{ marginBottom: '2.5rem' }}>
                    {block.heading && <h2 className="blog-section-heading">{block.heading}</h2>}
                    <div className="blog-body" dangerouslySetInnerHTML={{ __html: renderContent(block.body) }} />
                  </div>
                )
              })
            )}

            {/* FAQ blocks */}
            {faqBlocks.length > 0 && (
              <div className="blog-faq-section">
                <h2 className="blog-section-heading">Frequently Asked Questions</h2>
                <div className="blog-faq-list">
                  {faqBlocks.map((block, i) => {
                    if (block.type !== 'faq') return null
                    return (
                      <div key={i} className="blog-faq-item">
                        <h3 className="blog-faq-q">
                          <span className="blog-faq-num">{i + 1}</span>
                          {block.question}
                        </h3>
                        <div className="blog-body blog-faq-a" dangerouslySetInnerHTML={{ __html: renderContent(block.answer) }} />
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Internal links to relevant Flare services */}
            {(() => {
              const links = getInternalLinks(post.category)
              return (
                <div className="blog-related-services" style={{ marginTop: '3rem', padding: '1.5rem', background: 'var(--ink-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--ink-100)' }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-500)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 12px' }}>Related Flare Services</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {links.map(link => (
                      <Link key={link.href} href={link.href} style={{
                        display: 'inline-block', padding: '6px 14px',
                        background: '#fff', border: '1px solid var(--ink-200)',
                        borderRadius: '999px', fontSize: 14, fontWeight: 600,
                        color: 'var(--primary-600)', textDecoration: 'none',
                        transition: 'border-color .15s, background .15s',
                      }}>
                        {link.label}
                      </Link>
                    ))}
                    <Link href="/case-studies/" style={{
                      display: 'inline-block', padding: '6px 14px',
                      background: 'var(--primary-600)', border: '1px solid var(--primary-600)',
                      borderRadius: '999px', fontSize: 14, fontWeight: 600,
                      color: '#fff', textDecoration: 'none',
                    }}>
                      See our work
                    </Link>
                  </div>
                </div>
              )
            })()}

            {/* Author */}
            <div className="blog-author" style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--ink-100)' }}>
              <p className="blog-author-name">
                Written by <strong>{post.author}</strong>
                {post.authorLinkedIn && (
                  <a href={post.authorLinkedIn} target="_blank" rel="noopener noreferrer" className="blog-author-li-btn" aria-label="LinkedIn profile">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ verticalAlign: 'middle', marginLeft: 8 }}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                  </a>
                )}
              </p>
              <p style={{ fontSize: 14, color: 'var(--ink-500)', margin: '4px 0 0' }}>
                Published by <a href="https://www.flaretechnologies.in/" style={{ color: 'var(--ink-500)' }}>Flare Technologies</a> - B2B lead generation, marketing and custom software for growth-stage companies.
              </p>
            </div>

            <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--ink-100)' }}>
              <Link href="/blog/" className="btn btn-outline">- Back to blog</Link>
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
