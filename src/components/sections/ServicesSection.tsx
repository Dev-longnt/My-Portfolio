import { Globe, Smartphone, MessageSquare, Cpu } from 'lucide-react'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'

interface ServiceItem {
  title: string
  description: string
  cta: string
}

interface ServicesSectionProps {
  dict: {
    eyebrow: string
    title: string
    description: string
    items: ServiceItem[]
  }
}

const icons = [Globe, Smartphone, MessageSquare, Cpu]

export function ServicesSection({ dict }: ServicesSectionProps) {
  return (
    <Section id="services" background="slate">
      <SectionHeading
        eyebrow={dict.eyebrow}
        title={dict.title}
        description={dict.description}
        align="center"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dict.items.map((item, index) => {
          const Icon = icons[index]
          return (
            <div
              key={item.title}
              className="group rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-navy-300 hover:shadow-md md:p-8"
            >
              {/* Icon */}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-navy-100">
                {Icon && (
                  <Icon
                    className="h-6 w-6 text-navy-600"
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Title */}
              <h3 className="mb-2 font-heading text-xl font-bold text-slate-950">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mb-4 font-body text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>

              {/* CTA link */}
              <span className="font-body text-sm font-semibold text-navy-600 transition-colors group-hover:text-navy-700">
                {item.cta}
              </span>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
