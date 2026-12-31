import type { MetadataRoute } from 'next'

// Pages that should never be crawled or indexed by anyone
const disallow = ['/admin', '/api', '/thank-you', '/thank-you-application']

// Training crawlers — blocked (they scrape content to train AI models, not for search)
const trainingCrawlers = [
  'GPTBot',          // OpenAI model training (separate from OAI-SearchBot)
  'ClaudeBot',       // Anthropic training (separate from Claude-SearchBot)
  'Google-Extended', // Google Gemini/Bard training
  'Applebot-Extended',
  'CCBot',
  'cohere-ai',
  'Meta-ExternalAgent',
]

// Search/discovery crawlers — allowed on public pages, blocked only on admin/api
// OAI-SearchBot  = ChatGPT search discovery
// Claude-SearchBot / Claude-User = Anthropic search
// PerplexityBot / Perplexity-User = Perplexity search
// ChatGPT-User   = ChatGPT browsing
const searchCrawlers = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // All crawlers: allow everything except admin/api/thankyou
      {
        userAgent: '*',
        allow: '/',
        disallow,
      },
      // Search crawlers: explicitly allowed on public pages
      ...searchCrawlers.map(userAgent => ({
        userAgent,
        allow: '/',
        disallow,
      })),
      // Training crawlers: blocked from everything
      ...trainingCrawlers.map(userAgent => ({
        userAgent,
        disallow: ['/'],
      })),
    ],
    sitemap: 'https://www.flaretechnologies.in/sitemap.xml',
  }
}
