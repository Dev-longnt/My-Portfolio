import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Badge } from '@/components/ui/Badge'

interface PortfolioItem {
  title: string
  description: string
  tags: string[]
}

interface PortfolioSectionProps {
  dict: {
    eyebrow: string
    title: string
    description: string
    cta: string
    items: PortfolioItem[]
  }
  lang: string
}

export function PortfolioSection({ dict, lang }: PortfolioSectionProps) {
  return (
    <Section id="portfolio" background="white">
      <SectionHeading
        eyebrow={dict.eyebrow}
        title={dict.title}
        description={dict.description}
        align="center"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dict.items.map((item) => (
          <div
            key={item.title}
            className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-navy-300 hover:shadow-md"
          >
            {/* Image placeholder */}
            <div className="flex h-48 items-center justify-center bg-slate-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-100">
                <ExternalLink className="h-5 w-5 text-navy-600" aria-hidden="true" />
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="mb-2 font-heading text-lg font-bold text-slate-950">
                {item.title}
              </h3>
              <p className="mb-4 font-body text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="default" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View all CTA */}
      <div className="mt-10 text-center">
        <Link
          href={`/${lang}/du-an`}
          className="inline-flex items-center gap-2 font-body text-sm font-semibold text-navy-600 transition-colors hover:text-navy-700"
        >
          {dict.cta}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Section>
  )
}
