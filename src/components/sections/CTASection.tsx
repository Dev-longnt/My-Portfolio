import Link from 'next/link'
import { Section } from '@/components/layout/Section'

interface CTASectionProps {
  dict: {
    title: string
    description: string
    cta_primary: string
    cta_accent: string
  }
  lang: string
}

export function CTASection({ dict, lang }: CTASectionProps) {
  return (
    <Section background="navy" className="text-center">
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-4 font-heading text-3xl font-bold text-white md:text-4xl">
          {dict.title}
        </h2>
        <p className="mb-8 font-body text-lg leading-relaxed text-navy-300">
          {dict.description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href={`/${lang}/lien-he`}
            className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 font-heading text-sm font-semibold tracking-wide text-navy-600 transition-all duration-150 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-800"
          >
            {dict.cta_primary}
          </Link>
          <a
            href="https://zalo.me/your-id"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 font-heading text-sm font-bold text-navy-950 shadow-gold transition-all duration-150 hover:bg-gold-400 focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-800"
          >
            {dict.cta_accent}
          </a>
        </div>
      </div>
    </Section>
  )
}
