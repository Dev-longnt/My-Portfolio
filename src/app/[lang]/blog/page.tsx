import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Calendar, Clock } from 'lucide-react'
import { getDictionary, hasLocale } from '@/lib/i18n/dictionaries'
import { getAllPosts } from '@/lib/blog'
import { siteConfig } from '@/config/site'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Badge } from '@/components/ui/Badge'

type Props = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const isVi = lang === 'vi'

  return {
    title: isVi ? 'Blog | Agency Name' : 'Blog | Agency Name',
    description: isVi
      ? 'Chia sẻ kiến thức về thiết kế website, app mobile, Zalo Mini App và chuyển đổi số.'
      : 'Knowledge sharing about website design, mobile app, Zalo Mini App and digital transformation.',
    openGraph: {
      title: 'Blog | Agency Name',
      description: isVi
        ? 'Chia sẻ kiến thức & kinh nghiệm'
        : 'Knowledge & experience sharing',
      url: `${siteConfig.url}/${lang}/blog`,
      siteName: siteConfig.name,
      locale: isVi ? 'vi_VN' : 'en_US',
      type: 'website',
    },
    alternates: {
      canonical: `${siteConfig.url}/${lang}/blog`,
      languages: {
        vi: `${siteConfig.url}/vi/blog`,
        en: `${siteConfig.url}/en/blog`,
      },
    },
  }
}

export default async function BlogPage({ params }: Props) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  const posts = getAllPosts(lang)

  return (
    <Section background="slate">
      <SectionHeading
        eyebrow={dict.blog.eyebrow}
        title={dict.blog.title}
        description={dict.blog.description}
        align="center"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/${lang}/blog/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-navy-300 hover:shadow-md"
          >
            {/* Image placeholder */}
            <div className="flex h-44 items-center justify-center bg-slate-100">
              <span className="font-heading text-2xl font-bold text-slate-300" aria-hidden="true">
                Blog
              </span>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6">
              <Badge variant="default" size="sm" className="mb-3 w-fit">
                {post.category}
              </Badge>

              <h3 className="mb-2 font-heading text-lg font-bold leading-snug text-slate-950 group-hover:text-navy-600">
                {post.title}
              </h3>

              <p className="mb-4 flex-1 font-body text-sm leading-relaxed text-slate-600">
                {post.description}
              </p>

              <div className="flex items-center gap-4 border-t border-slate-100 pt-4">
                <span className="flex items-center gap-1.5 font-body text-xs text-slate-400">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {new Date(post.date).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
                <span className="flex items-center gap-1.5 font-body text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.readingTime}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  )
}
