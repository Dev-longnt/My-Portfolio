import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from '@/lib/i18n/dictionaries'
import { siteConfig } from '@/config/site'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { PortfolioGrid } from '@/components/sections/PortfolioGrid'

type Props = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const isVi = lang === 'vi'

  return {
    title: isVi
      ? 'Dự án | Agency Name'
      : 'Projects | Agency Name',
    description: isVi
      ? 'Xem các dự án website, app mobile, Zalo Mini App và số hóa doanh nghiệp tôi đã thực hiện.'
      : 'View website, mobile app, Zalo Mini App and digital transformation projects I have delivered.',
    openGraph: {
      title: isVi ? 'Dự án | Agency Name' : 'Projects | Agency Name',
      description: isVi
        ? 'Dự án tiêu biểu tôi đã thực hiện'
        : 'Featured projects I have delivered',
      url: `${siteConfig.url}/${lang}/du-an`,
      siteName: siteConfig.name,
      locale: isVi ? 'vi_VN' : 'en_US',
      type: 'website',
    },
    alternates: {
      canonical: `${siteConfig.url}/${lang}/du-an`,
      languages: {
        vi: `${siteConfig.url}/vi/du-an`,
        en: `${siteConfig.url}/en/du-an`,
      },
    },
  }
}

export default async function PortfolioPage({ params }: Props) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  const portfolio = dict.portfolioPage

  // Extract unique categories
  const categories = Array.from(
    new Set(portfolio.items.map((item: { category: string }) => item.category))
  )

  return (
    <>
      <Section background="slate">
        <SectionHeading
          eyebrow={portfolio.eyebrow}
          title={portfolio.title}
          description={portfolio.description}
          align="center"
        />

        <PortfolioGrid
          items={portfolio.items}
          categories={categories}
          allLabel={portfolio.all}
        />
      </Section>
    </>
  )
}
