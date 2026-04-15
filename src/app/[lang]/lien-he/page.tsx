import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'
import { getDictionary, hasLocale } from '@/lib/i18n/dictionaries'
import { siteConfig } from '@/config/site'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { ContactForm } from '@/components/sections/ContactForm'

type Props = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const isVi = lang === 'vi'

  return {
    title: isVi ? 'Liên hệ | Agency Name' : 'Contact | Agency Name',
    description: isVi
      ? 'Liên hệ để nhận tư vấn miễn phí về thiết kế website, app mobile, Zalo Mini App và số hóa doanh nghiệp.'
      : 'Get in touch for a free consultation on website design, mobile app, Zalo Mini App and digital transformation.',
    openGraph: {
      title: isVi ? 'Liên hệ | Agency Name' : 'Contact | Agency Name',
      description: isVi
        ? 'Liên hệ để nhận tư vấn miễn phí'
        : 'Get in touch for a free consultation',
      url: `${siteConfig.url}/${lang}/lien-he`,
      siteName: siteConfig.name,
      locale: isVi ? 'vi_VN' : 'en_US',
      type: 'website',
    },
    alternates: {
      canonical: `${siteConfig.url}/${lang}/lien-he`,
      languages: {
        vi: `${siteConfig.url}/vi/lien-he`,
        en: `${siteConfig.url}/en/lien-he`,
      },
    },
  }
}

export default async function ContactPage({ params }: Props) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  const contact = dict.contact

  return (
    <Section background="slate">
      <SectionHeading
        eyebrow={contact.eyebrow}
        title={contact.title}
        description={contact.description}
        align="center"
      />

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Form — 2 cols */}
        <div className="lg:col-span-2">
          <ContactForm dict={contact.form} />
        </div>

        {/* Sidebar — 1 col */}
        <div className="flex flex-col gap-6">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 font-heading text-lg font-bold text-slate-950">
              {contact.info.title}
            </h3>

            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                <a
                  href={`tel:${contact.info.phone.replace(/\s/g, '')}`}
                  className="font-body text-sm text-slate-600 transition-colors hover:text-navy-600"
                >
                  {contact.info.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                <a
                  href={`mailto:${contact.info.email}`}
                  className="font-body text-sm text-slate-600 transition-colors hover:text-navy-600"
                >
                  {contact.info.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                <span className="font-body text-sm text-slate-600">
                  {contact.info.address}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                <div>
                  <p className="font-body text-sm font-medium text-slate-800">
                    {contact.info.hours}
                  </p>
                  <p className="font-body text-sm text-slate-600">
                    {contact.info.hours_value}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Zalo CTA */}
          <a
            href={siteConfig.links.zalo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-4 font-heading text-sm font-bold text-navy-950 shadow-gold transition-all duration-150 hover:bg-gold-400"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {contact.info.zalo}
          </a>
        </div>
      </div>
    </Section>
  )
}
