import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check, ArrowLeft } from 'lucide-react'
import { getDictionary, hasLocale } from '@/lib/i18n/dictionaries'
import { getServiceBySlug, getAllServiceSlugs } from '@/lib/services'
import { siteConfig } from '@/config/site'
import { Section } from '@/components/layout/Section'
import { ServiceSchema } from '@/components/seo/JsonLd'

type Props = {
  params: Promise<{ lang: string; slug: string }>
}

export async function generateStaticParams() {
  const slugs = getAllServiceSlugs()
  const locales = siteConfig.locales

  return locales.flatMap((lang) =>
    slugs.map((slug) => ({ lang, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params

  if (!hasLocale(lang)) return {}

  const dict = await getDictionary(lang)
  const serviceDict = dict.serviceDetail[slug as keyof typeof dict.serviceDetail]

  if (!serviceDict || typeof serviceDict === 'string') return {}

  return {
    title: `${serviceDict.title} | ${siteConfig.name}`,
    description: serviceDict.description,
    openGraph: {
      title: `${serviceDict.title} | ${siteConfig.name}`,
      description: serviceDict.description,
      url: `${siteConfig.url}/${lang}/dich-vu/${slug}`,
      siteName: siteConfig.name,
      locale: lang === 'vi' ? 'vi_VN' : 'en_US',
      type: 'website',
    },
    alternates: {
      canonical: `${siteConfig.url}/${lang}/dich-vu/${slug}`,
      languages: {
        vi: `${siteConfig.url}/vi/dich-vu/${slug}`,
        en: `${siteConfig.url}/en/dich-vu/${slug}`,
      },
    },
  }
}

export default async function ServiceDetailPage({ params }: Props) {
  const { lang, slug } = await params

  if (!hasLocale(lang)) notFound()

  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const dict = await getDictionary(lang)
  const detail = dict.serviceDetail
  const serviceDict = detail[slug as keyof typeof detail]

  if (!serviceDict || typeof serviceDict === 'string') notFound()

  const Icon = service.icon

  return (
    <>
      <ServiceSchema
        name={serviceDict.title}
        description={serviceDict.description}
        url={`${siteConfig.url}/${lang}/dich-vu/${slug}`}
        providerName={siteConfig.name}
      />

      {/* Service Hero */}
      <Section background="navy-dark">
        <Link
          href={`/${lang}/#services`}
          className="mb-6 inline-flex items-center gap-2 font-body text-sm text-navy-300 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {detail.back}
        </Link>

        <div className="flex items-start gap-6">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy-800">
            <Icon className="h-7 w-7 text-navy-300" aria-hidden="true" />
          </div>
          <div>
            <h1 className="mb-3 font-heading text-3xl font-bold text-white md:text-4xl">
              {serviceDict.title}
            </h1>
            <p className="max-w-2xl font-body text-lg leading-relaxed text-navy-300">
              {serviceDict.long_description}
            </p>
          </div>
        </div>
      </Section>

      {/* Features */}
      <Section background="white">
        <h2 className="mb-8 font-heading text-2xl font-bold text-slate-950 md:text-3xl">
          {detail.features_title}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {serviceDict.features.map((feature: string) => (
            <div
              key={feature}
              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-100">
                <Check className="h-3.5 w-3.5 text-navy-600" aria-hidden="true" />
              </div>
              <p className="font-body text-sm leading-relaxed text-slate-700">
                {feature}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="navy">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 font-heading text-2xl font-bold text-white md:text-3xl">
            {detail.cta_title}
          </h2>
          <p className="mb-8 font-body text-lg leading-relaxed text-navy-300">
            {detail.cta_description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={`/${lang}/lien-he`}
              className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 font-heading text-sm font-semibold tracking-wide text-navy-600 transition-all duration-150 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-800"
            >
              {detail.cta_primary}
            </Link>
            <a
              href={siteConfig.links.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 font-heading text-sm font-bold text-navy-950 shadow-gold transition-all duration-150 hover:bg-gold-400 focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-800"
            >
              {detail.cta_accent}
            </a>
          </div>
        </div>
      </Section>
    </>
  )
}
