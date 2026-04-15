import Link from 'next/link'
import { Section } from '@/components/layout/Section'

interface HeroDict {
  eyebrow: string
  title: string
  description: string
  cta_primary: string
  cta_accent: string
  stats: {
    projects: string
    experience: string
    ontime: string
  }
}

interface HeroSectionProps {
  dict: HeroDict
  lang: string
}

export function HeroSection({ dict, lang }: HeroSectionProps) {
  return (
    <Section background="navy-dark" className="relative overflow-hidden">
      <div className="grid min-h-[80vh] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left content */}
        <div className="flex flex-col gap-6">
          {/* Eyebrow badge */}
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-navy-800 px-4 py-1.5 font-body text-xs font-medium text-navy-300">
            {dict.eyebrow}
          </span>

          {/* H1 */}
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            {dict.title}
          </h1>

          {/* Lead paragraph */}
          <p className="max-w-xl font-body text-lg leading-relaxed text-slate-300">
            {dict.description}
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 border-t border-navy-800 pt-6">
            {Object.values(dict.stats).map((stat) => (
              <span
                key={stat}
                className="font-heading text-sm font-semibold text-navy-300"
              >
                {stat}
              </span>
            ))}
          </div>

          {/* CTA row */}
          <div className="flex flex-wrap gap-4">
            <Link
              href={`/${lang}/#services`}
              className="inline-flex items-center justify-center rounded-md bg-navy-600 px-6 py-3 font-heading text-sm font-semibold tracking-wide text-white shadow-navy transition-all duration-150 hover:bg-navy-700 focus-visible:ring-2 focus-visible:ring-navy-400 focus-visible:ring-offset-2"
            >
              {dict.cta_primary}
            </Link>
            <a
              href="https://zalo.me/your-id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 font-heading text-sm font-bold text-navy-950 shadow-gold transition-all duration-150 hover:bg-gold-400 focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
            >
              {dict.cta_accent}
            </a>
          </div>
        </div>

        {/* Right visual placeholder */}
        <div className="hidden lg:flex lg:items-center lg:justify-center">
          <div className="relative h-80 w-80 rounded-2xl border border-navy-700 bg-navy-800/50 p-8">
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="h-16 w-16 rounded-lg bg-navy-600" aria-hidden="true" />
              <p className="font-heading text-lg font-semibold text-white">
                Your Project
              </p>
              <p className="font-body text-sm text-navy-300">
                Visual placeholder
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
