interface PersonSchemaProps {
  name: string
  jobTitle: string
  url: string
  sameAs?: string[]
  knowsAbout?: string[]
}

export function PersonSchema({
  name,
  jobTitle,
  url,
  sameAs = [],
  knowsAbout = [],
}: PersonSchemaProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle,
    url,
    sameAs,
    knowsAbout,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
  )
}

interface ServiceSchemaProps {
  name: string
  description: string
  url: string
  providerName: string
}

export function ServiceSchema({
  name,
  description,
  url,
  providerName,
}: ServiceSchemaProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url,
    provider: {
      '@type': 'Person',
      name: providerName,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
  )
}



interface ArticleSchemaProps {
  title: string
  description: string
  url: string
  datePublished: string
  authorName: string
}

export function ArticleSchema({
  title,
  description,
  url,
  datePublished,
  authorName,
}: ArticleSchemaProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    datePublished,
    author: {
      '@type': 'Person',
      name: authorName,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
  )
}
