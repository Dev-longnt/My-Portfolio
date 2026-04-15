'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

export function LanguageToggle({ lang }: { lang: string }) {
  const pathname = usePathname()

  function getLocalePath(targetLocale: string) {
    // Replace /vi/... or /en/... with target locale
    return pathname.replace(/^\/(vi|en)/, `/${targetLocale}`)
  }

  return (
    <div className="flex items-center gap-1 rounded-md border border-slate-200 p-0.5">
      <Link
        href={getLocalePath('vi')}
        className={cn(
          'rounded px-2 py-1 font-body text-xs font-medium transition-colors duration-150',
          lang === 'vi'
            ? 'bg-navy-600 text-white'
            : 'text-slate-600 hover:text-navy-600'
        )}
        aria-label="Chuyển sang tiếng Việt"
      >
        VI
      </Link>
      <Link
        href={getLocalePath('en')}
        className={cn(
          'rounded px-2 py-1 font-body text-xs font-medium transition-colors duration-150',
          lang === 'en'
            ? 'bg-navy-600 text-white'
            : 'text-slate-600 hover:text-navy-600'
        )}
        aria-label="Switch to English"
      >
        EN
      </Link>
    </div>
  )
}
