'use client'

import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'

interface PortfolioItem {
  title: string
  description: string
  category: string
  tags: string[]
}

interface PortfolioGridProps {
  items: PortfolioItem[]
  categories: string[]
  allLabel: string
}

export function PortfolioGrid({ items, categories, allLabel }: PortfolioGridProps) {
  const [active, setActive] = useState<string | null>(null)

  const filtered = active
    ? items.filter((item) => item.category === active)
    : items

  return (
    <>
      {/* Filter tabs */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setActive(null)}
          className={cn(
            'rounded-full px-4 py-2 font-body text-sm font-medium transition-colors duration-150',
            active === null
              ? 'bg-navy-600 text-white'
              : 'bg-white text-slate-600 hover:bg-navy-50 hover:text-navy-600'
          )}
        >
          {allLabel}
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={cn(
              'rounded-full px-4 py-2 font-body text-sm font-medium transition-colors duration-150',
              active === cat
                ? 'bg-navy-600 text-white'
                : 'bg-white text-slate-600 hover:bg-navy-50 hover:text-navy-600'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.title}
            className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-navy-300 hover:shadow-md"
          >
            {/* Image placeholder */}
            <div className="flex h-48 items-center justify-center bg-slate-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-100">
                <ExternalLink
                  className="h-5 w-5 text-navy-600"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-heading text-lg font-bold text-slate-950">
                  {item.title}
                </h3>
                <Badge variant="accent" size="sm">
                  {item.category}
                </Badge>
              </div>
              <p className="mb-4 font-body text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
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
    </>
  )
}
