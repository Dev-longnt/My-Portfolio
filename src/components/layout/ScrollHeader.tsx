'use client'

import { useSyncExternalStore } from 'react'
import { cn } from '@/lib/utils'

interface ScrollHeaderProps {
  children: React.ReactNode
}

function getScrollSnapshot() {
  return window.scrollY > 80
}

function getServerSnapshot() {
  return false
}

function subscribeToScroll(callback: () => void) {
  window.addEventListener('scroll', callback, { passive: true })
  return () => window.removeEventListener('scroll', callback)
}

export function ScrollHeader({ children }: ScrollHeaderProps) {
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrollSnapshot,
    getServerSnapshot
  )

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-200 ease-out',
        scrolled
          ? 'border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-sm'
          : 'bg-transparent'
      )}
    >
      {children}
    </header>
  )
}
