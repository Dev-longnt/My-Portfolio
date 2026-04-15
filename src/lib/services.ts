import { Globe, Smartphone, MessageSquare, Cpu } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface ServiceData {
  slug: string
  icon: LucideIcon
}

export const services: ServiceData[] = [
  { slug: 'thiet-ke-website', icon: Globe },
  { slug: 'app-mobile', icon: Smartphone },
  { slug: 'zalo-mini-app', icon: MessageSquare },
  { slug: 'so-hoa-doanh-nghiep', icon: Cpu },
]

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug)
}

export function getAllServiceSlugs() {
  return services.map((s) => s.slug)
}
