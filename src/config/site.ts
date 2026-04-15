export const siteConfig = {
  name: 'Agency Name',
  description: 'Dịch vụ thiết kế website, app mobile, Zalo Mini App và số hóa doanh nghiệp',
  url: 'https://yourdomain.vn',
  ogImage: 'https://yourdomain.vn/og.jpg',
  links: {
    zalo: 'https://zalo.me/your-id',
    github: 'https://github.com/your-username',
    linkedin: 'https://linkedin.com/in/your-username',
  },
  locales: ['vi', 'en'] as const,
  defaultLocale: 'vi' as const,
} as const

export type Locale = (typeof siteConfig.locales)[number]
