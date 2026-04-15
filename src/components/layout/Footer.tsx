import Link from 'next/link'
import { Github, Linkedin, MessageCircle } from 'lucide-react'
import { siteConfig } from '@/config/site'

interface FooterDict {
  tagline: string
  services_title: string
  company_title: string
  contact_title: string
  copyright: string
  built_with: string
}

interface NavDict {
  services: string
  projects: string
  blog: string
  pricing: string
  contact: string
}

interface FooterProps {
  lang: string
  dict: FooterDict
  navDict: NavDict
}

export function Footer({ lang, dict, navDict }: FooterProps) {
  const serviceLinks = [
    { label: 'Thiết kế Website', href: `/${lang}/dich-vu/thiet-ke-website` },
    { label: 'App Mobile', href: `/${lang}/dich-vu/app-mobile` },
    { label: 'Zalo Mini App', href: `/${lang}/dich-vu/zalo-mini-app` },
    { label: 'Số hóa doanh nghiệp', href: `/${lang}/dich-vu/so-hoa-doanh-nghiep` },
  ]

  const companyLinks = [
    { label: navDict.projects, href: `/${lang}/du-an` },
    { label: navDict.blog, href: `/${lang}/blog` },
    { label: navDict.pricing, href: `/${lang}/bang-gia` },
    { label: navDict.contact, href: `/${lang}/lien-he` },
  ]

  return (
    <footer className="bg-navy-950 py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand */}
          <div>
            <Link
              href={`/${lang}`}
              className="font-heading text-xl font-bold text-white"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-3 font-body text-sm leading-relaxed text-slate-400">
              {dict.tagline}
            </p>
            {/* Social icons */}
            <div className="mt-4 flex gap-3">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-navy-800 hover:text-white"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-navy-800 hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.links.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-navy-800 hover:text-white"
                aria-label="Zalo"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Col 2: Dịch vụ */}
          <div>
            <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {dict.services_title}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Công ty */}
          <div>
            <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {dict.company_title}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Liên hệ */}
          <div>
            <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {dict.contact_title}
            </h3>
            <ul className="flex flex-col gap-2.5 font-body text-sm text-slate-400">
              <li>
                <a
                  href="tel:+84123456789"
                  className="transition-colors hover:text-white"
                >
                  +84 123 456 789
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@yourdomain.vn"
                  className="transition-colors hover:text-white"
                >
                  hello@yourdomain.vn
                </a>
              </li>
              <li>TP. Hồ Chí Minh, Việt Nam</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-8 sm:flex-row">
          <p className="font-body text-xs text-slate-400">{dict.copyright}</p>
          <p className="font-body text-xs text-slate-400">{dict.built_with}</p>
        </div>
      </div>
    </footer>
  )
}
