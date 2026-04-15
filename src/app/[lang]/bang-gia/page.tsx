import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { getDictionary, hasLocale } from '@/lib/i18n/dictionaries'
import { siteConfig } from '@/config/site'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

type Props = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const isVi = lang === 'vi'

  return {
    title: isVi ? 'Bảng giá | Agency Name' : 'Pricing | Agency Name',
    description: isVi
      ? 'Bảng giá dịch vụ thiết kế website, app mobile, Zalo Mini App. Minh bạch, cạnh tranh.'
      : 'Pricing for website design, mobile app, Zalo Mini App services. Transparent and competitive.',
    openGraph: {
      title: isVi ? 'Bảng giá | Agency Name' : 'Pricing | Agency Name',
      description: isVi
        ? 'Bảng giá dịch vụ minh bạch'
        : 'Transparent service pricing',
      url: `${siteConfig.url}/${lang}/bang-gia`,
      siteName: siteConfig.name,
      locale: isVi ? 'vi_VN' : 'en_US',
      type: 'website',
    },
    alternates: {
      canonical: `${siteConfig.url}/${lang}/bang-gia`,
      languages: {
        vi: `${siteConfig.url}/vi/bang-gia`,
        en: `${siteConfig.url}/en/bang-gia`,
      },
    },
  }
}

interface PricingPlan {
  name: string
  price: string
  description: string
  features: string[]
  popular: boolean
}

export default async function PricingPage({ params }: Props) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  const pricing = dict.pricing

  return (
    <Section background="slate">
      <SectionHeading
        eyebrow={pricing.eyebrow}
        title={pricing.title}
        description={pricing.description}
        align="center"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {pricing.plans.map((plan: PricingPlan) => (
          <div
            key={plan.name}
            className={cn(
              'relative flex flex-col rounded-lg border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md md:p-8',
              plan.popular
                ? 'border-navy-600 ring-2 ring-navy-600'
                : 'border-slate-200'
            )}
          >
            {/* Popular badge */}
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge variant="accent">{pricing.popular}</Badge>
              </div>
            )}

            {/* Plan header */}
            <div className="mb-6">
              <h3 className="mb-1 font-heading text-xl font-bold text-slate-950">
                {plan.name}
              </h3>
              <p className="mb-3 font-body text-sm text-slate-600">
                {plan.description}
              </p>
              <p className="font-heading text-3xl font-bold text-navy-600">
                {plan.price}
              </p>
            </div>

            {/* Features */}
            <ul className="mb-8 flex flex-1 flex-col gap-3">
              {plan.features.map((feature: string) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-100">
                    <Check className="h-3 w-3 text-navy-600" aria-hidden="true" />
                  </div>
                  <span className="font-body text-sm text-slate-700">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Link
              href={`/${lang}/lien-he`}
              className={cn(
                'flex items-center justify-center rounded-md px-6 py-3 font-heading text-sm font-semibold tracking-wide transition-all duration-150',
                plan.popular
                  ? 'bg-navy-600 text-white shadow-navy hover:bg-navy-700'
                  : 'border-[1.5px] border-navy-600 bg-white text-navy-600 hover:bg-navy-50'
              )}
            >
              {pricing.cta}
            </Link>
          </div>
        ))}
      </div>
    </Section>
  )
}
