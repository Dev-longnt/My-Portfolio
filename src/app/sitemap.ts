import type { MetadataRoute } from 'next'
import { siteConfig } from '@/config/site'
import { getAllServiceSlugs } from '@/lib/services'
import { getAllPostSlugs } from '@/lib/blog'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url
  const locales = siteConfig.locales
  const now = new Date()

  // Static pages
  const staticPages = ['', '/du-an', '/lien-he', '/bang-gia', '/blog']

  const staticEntries: MetadataRoute.Sitemap = staticPages.flatMap((page) =>
    locales.map((lang) => ({
      url: `${baseUrl}/${lang}${page}`,
      lastModified: now,
      changeFrequency: page === '' ? 'weekly' as const : 'monthly' as const,
      priority: page === '' ? 1.0 : 0.8,
    }))
  )

  // Service pages
  const serviceSlugs = getAllServiceSlugs()
  const serviceEntries: MetadataRoute.Sitemap = serviceSlugs.flatMap((slug) =>
    locales.map((lang) => ({
      url: `${baseUrl}/${lang}/dich-vu/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  )

  // Blog posts
  const postSlugs = getAllPostSlugs()
  const blogEntries: MetadataRoute.Sitemap = postSlugs.map(({ lang, slug }) => ({
    url: `${baseUrl}/${lang}/blog/${slug}`,
    lastModified: now,
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }))

  return [...staticEntries, ...serviceEntries, ...blogEntries]
}
