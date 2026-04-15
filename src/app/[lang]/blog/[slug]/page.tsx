import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import { getDictionary, hasLocale } from '@/lib/i18n/dictionaries'
import { getPostBySlug, getAllPostSlugs } from '@/lib/blog'
import { siteConfig } from '@/config/site'
import { Section } from '@/components/layout/Section'
import { Badge } from '@/components/ui/Badge'
import { ArticleSchema } from '@/components/seo/JsonLd'

type Props = {
  params: Promise<{ lang: string; slug: string }>
}

export async function generateStaticParams() {
  return getAllPostSlugs()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params

  if (!hasLocale(lang)) return {}

  const post = getPostBySlug(slug, lang)
  if (!post) return {}

  return {
    title: `${post.title} | ${siteConfig.name}`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${siteConfig.url}/${lang}/blog/${slug}`,
      siteName: siteConfig.name,
      locale: lang === 'vi' ? 'vi_VN' : 'en_US',
      type: 'article',
      publishedTime: post.date,
    },
    alternates: {
      canonical: `${siteConfig.url}/${lang}/blog/${slug}`,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { lang, slug } = await params

  if (!hasLocale(lang)) notFound()

  const post = getPostBySlug(slug, lang)
  if (!post) notFound()

  const dict = await getDictionary(lang)

  return (
    <>
      <ArticleSchema
        title={post.title}
        description={post.description}
        url={`${siteConfig.url}/${lang}/blog/${slug}`}
        datePublished={post.date}
        authorName={siteConfig.name}
      />

      <Section background="white">
        <div className="mx-auto max-w-3xl">
          {/* Back link */}
          <Link
            href={`/${lang}/blog`}
            className="mb-6 inline-flex items-center gap-2 font-body text-sm text-slate-500 transition-colors hover:text-navy-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {dict.blog.back}
          </Link>

          {/* Header */}
          <header className="mb-8">
            <Badge variant="default" size="sm" className="mb-4">
              {post.category}
            </Badge>

            <h1 className="mb-4 font-heading text-3xl font-bold leading-tight text-slate-950 md:text-4xl">
              {post.title}
            </h1>

            <p className="mb-4 font-body text-lg leading-relaxed text-slate-600">
              {post.description}
            </p>

            <div className="flex items-center gap-4 border-b border-slate-200 pb-6">
              <span className="flex items-center gap-1.5 font-body text-sm text-slate-400">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {new Date(post.date).toLocaleDateString(
                  lang === 'vi' ? 'vi-VN' : 'en-US',
                  { year: 'numeric', month: 'long', day: 'numeric' }
                )}
              </span>
              <span className="flex items-center gap-1.5 font-body text-sm text-slate-400">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {post.readingTime}
              </span>
            </div>
          </header>

          {/* Content — rendered as simple prose */}
          <article className="prose-article">
            {post.content.split('\n').map((line, i) => {
              const trimmed = line.trim()
              if (!trimmed) return <br key={i} />

              if (trimmed.startsWith('## ')) {
                return (
                  <h2
                    key={i}
                    className="mb-4 mt-8 font-heading text-2xl font-bold text-slate-950"
                  >
                    {trimmed.replace('## ', '')}
                  </h2>
                )
              }

              if (trimmed.startsWith('### ')) {
                return (
                  <h3
                    key={i}
                    className="mb-3 mt-6 font-heading text-xl font-semibold text-slate-950"
                  >
                    {trimmed.replace('### ', '')}
                  </h3>
                )
              }

              if (trimmed.startsWith('- ')) {
                return (
                  <li
                    key={i}
                    className="ml-4 list-disc font-body text-base leading-relaxed text-slate-700"
                  >
                    {trimmed.replace('- ', '')}
                  </li>
                )
              }

              return (
                <p
                  key={i}
                  className="mb-4 max-w-[65ch] font-body text-base leading-relaxed text-slate-700"
                >
                  {trimmed}
                </p>
              )
            })}
          </article>

          {/* Tags */}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-200 pt-6">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline" size="sm">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
