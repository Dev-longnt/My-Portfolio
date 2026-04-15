'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { ScrollHeader } from './ScrollHeader'
import { LanguageToggle } from './LanguageToggle'
import { MobileNav } from './MobileNav'

interface NavDict {
  services: string
  projects: string
  blog: string
  pricing: string
  contact: string
  cta: string
}

interface HeaderProps {
  lang: string
  dict: NavDict
}

export function Header({ lang, dict }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleMobile = useCallback(() => setMobileOpen((prev) => !prev), [])
  const closeMobile = useCallback(() => setMobileOpen(false), [])

  const navLinks = [
    { label: dict.services, href: `/${lang}/#services` },
    { label: dict.projects, href: `/${lang}/du-an` },
    { label: dict.blog, href: `/${lang}/blog` },
    { label: dict.pricing, href: `/${lang}/bang-gia` },
    { label: dict.contact, href: `/${lang}/lien-he` },
  ]

  return (
    <ScrollHeader>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href={`/${lang}`}
          className="font-heading text-lg font-bold text-navy-600 transition-colors hover:text-navy-700"
        >
          Agency
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 font-body text-sm font-medium text-slate-600 transition-colors hover:bg-navy-50 hover:text-navy-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <LanguageToggle lang={lang} />

          {/* Desktop CTA */}
          <Link
            href={`/${lang}/lien-he`}
            className="hidden rounded-md bg-navy-600 px-5 py-2 font-heading text-sm font-semibold tracking-wide text-white shadow-navy transition-all duration-150 hover:bg-navy-700 lg:inline-flex"
          >
            {dict.cta}
          </Link>

          {/* Mobile hamburger */}
          <MobileNav
            links={navLinks}
            ctaLabel={dict.cta}
            ctaHref={`/${lang}/lien-he`}
            isOpen={mobileOpen}
            onToggle={toggleMobile}
            onClose={closeMobile}
          />
        </div>
      </div>
    </ScrollHeader>
  )
}
