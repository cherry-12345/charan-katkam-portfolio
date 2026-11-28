import type { MetadataRoute } from 'next'
import { SITE_URL } from './config/site'
import { insightPosts } from './data/insightsPosts'

const SITE_LAST_UPDATED = new Date('2026-11-28')

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/insights`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]

  const insightRoutes: MetadataRoute.Sitemap = insightPosts.map((post) => ({
    url: `${SITE_URL}/insights/${post.slug}`,
    lastModified: new Date(post.publishedOn),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...staticRoutes, ...insightRoutes]
}
