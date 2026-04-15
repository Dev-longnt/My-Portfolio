'use client'

import { useEffect, useCallback } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavLink {
  label: string
  href: string
}

interface MobileNavProps {
  links: NavLink[]
  ctaLabel: string
  ctaHref: string
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
}

export function MobileNav({
  links,
  ctaLabel,
  ctaHref,
  isOpen,
  onToggle,
  onClose,
}: MobileNavProps) {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose]
  )

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleEscape])

  return (
    <>
      {/* Hamburger button */}
      <button
        type="button"
        onClick={onToggle}
        className="flex h-10 w-10 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
        aria-label={isOpen ? 'Đóng menu' : 'Mở menu'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className={cn(
          'fixed right-0 top-0 z-50 flex h-full w-72 flex-col bg-white shadow-xl transition-transform duration-300 ease-out lg:hidden',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Close button */}
        <div className="flex justify-end p-4">
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100"
            aria-label="Đóng menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex flex-1 flex-col px-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="border-b border-slate-100 py-4 font-body text-base font-medium text-slate-800 transition-colors hover:text-navy-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Bottom CTA */}
        <div className="border-t border-slate-200 p-4">
          <Link
            href={ctaHref}
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-md bg-navy-600 px-6 py-3 font-heading text-sm font-semibold tracking-wide text-white shadow-navy transition-all duration-150 hover:bg-navy-700"
          >
            {ctaLabel}
          </Link>
          <a
            href="https://zalo.me/your-id"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="mt-3 flex w-full items-center justify-center rounded-md bg-gold-500 px-6 py-3 font-heading text-sm font-bold text-navy-950 shadow-gold transition-all duration-150 hover:bg-gold-400"
          >
            Chat Zalo
          </a>
        </div>
      </div>
    </>
  )
}
