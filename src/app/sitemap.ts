import type { MetadataRoute } from 'next'
import { PAGES } from '@/lib/content'
import { getPosts } from '@/lib/blogStore'

const DOMAIN = 'https://www.flaretechnologies.in'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = PAGES.map(p => ({
    url: p.slug === '' ? `${DOMAIN}/` : `${DOMAIN}/${p.slug}/`,
    lastModified: new Date('2026-12-30'),
    changeFrequency: 'monthly' as const,
    priority: p.slug === '' ? 1 : 0.8,
  }))

  // Blog listing page
  const blogIndex: MetadataRoute.Sitemap = [{
    url: `${DOMAIN}/blog/`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }]

  // Individual published blog posts
  let blogPosts: MetadataRoute.Sitemap = []
  try {
    const posts = await getPosts(true)
    blogPosts = posts.map(post => ({
      url: `${DOMAIN}/blog/${post.slug}/`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }))
  } catch {
    // If Supabase is unreachable at build time, skip blog posts gracefully
  }

  return [...staticPages, ...blogIndex, ...blogPosts]
}
