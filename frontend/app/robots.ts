import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/seo/site-config'

const aiCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
]

export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.publicIndexingAllowed) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
      sitemap: `${siteConfig.url}/sitemap.xml`,
      host: siteConfig.url,
    }
  }

  return {
    rules: [
      {
        // Named AI assistants follow the same rules as every other visitor.
        userAgent: ['*', ...aiCrawlers],
        allow: '/',
        disallow: [
          '/api/',
          '/api/admin/',
          '/api/auth/',
          '/admin/',
          '/dashboard/',
          '/preview/',
        ],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  }
}
