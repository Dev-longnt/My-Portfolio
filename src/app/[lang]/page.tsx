import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from '@/lib/i18n/dictionaries'
import { siteConfig } from '@/config/site'
import { HeroSection } from '@/components/sections/HeroSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { PortfolioSection } from '@/components/sections/PortfolioSection'
import { CTASection } from '@/components/sections/CTASection'
import { PersonSchema } from '@/components/seo/JsonLd'

type Props = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params

  const isVi = lang === 'vi'

  return {
    title: isVi
      ? 'Thiết kế Website, App Mobile, Zalo Mini App | Agency Name'
      : 'Website Design, Mobile App, Zalo Mini App | Agency Name',
    description: isVi
      ? 'Dịch vụ thiết kế website chuyên nghiệp, phát triển app mobile, Zalo Mini App và tư vấn số hóa doanh nghiệp tại Việt Nam.'
      : 'Professional website design, mobile app development, Zalo Mini App and digital transformation consulting in Vietnam.',
    keywords: isVi
      ? ['thiết kế website', 'app mobile', 'zalo mini app', 'số hóa doanh nghiệp', 'phát triển phần mềm']
      : ['website design', 'mobile app', 'zalo mini app', 'digital transformation', 'software development'],
    openGraph: {
      title: isVi
        ? 'Thiết kế Website, App Mobile, Zalo Mini App | Agency Name'
        : 'Website Design, Mobile App, Zalo Mini App | Agency Name',
      description: isVi
        ? 'Giải pháp số toàn diện cho doanh nghiệp của bạn'
        : 'Complete digital solutions for your business',
      url: `${siteConfig.url}/${lang}`,
      siteName: siteConfig.name,
      locale: isVi ? 'vi_VN' : 'en_US',
      type: 'website',
    },
    alternates: {
      canonical: `${siteConfig.url}/${lang}`,
      languages: {
        vi: `${siteConfig.url}/vi`,
        en: `${siteConfig.url}/en`,
      },
    },
  }
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)

  return (
    <>
      <PersonSchema
        name="Your Name"
        jobTitle="Full Stack Software Engineer"
        url={siteConfig.url}
        sameAs={[siteConfig.links.github, siteConfig.links.linkedin]}
        knowsAbout={[
          'Web Development',
          'Mobile App Development',
          'Zalo Mini App',
          'Digital Transformation',
        ]}
      />
      <HeroSection dict={dict.hero} lang={lang} />
      <ServicesSection dict={dict.services} />
      <PortfolioSection dict={dict.portfolio} lang={lang} />
      <CTASection dict={dict.cta} lang={lang} />
    </>
  )
}
