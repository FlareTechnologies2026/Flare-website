import React from 'react'
import type { PageData } from '@/lib/types'
import HeroInner from './HeroInner'
import Sections from './Sections'
import FaqSection from './FaqSection'
import RelatedSection from './RelatedSection'
import CtaBand from './CtaBand'

interface Props {
  page: PageData
}

const SITE = 'https://www.flaretechnologies.in'

// Structured data for inner pages, built from the same content that is
// rendered on the page: BreadcrumbList everywhere, Service on service
// pages, FAQPage where the page shows FAQs. This is what search engines
// and AI answer engines read to cite the page accurately.
function pageJsonLd(page: PageData): Record<string, unknown>[] {
  const url = `${SITE}/${page.slug}/`
  const name = page.title.split('|')[0].trim()
  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name, item: url },
      ],
    },
  ]

  if (page.kind === 'service' || page.kind === 'system' || page.kind === 'build') {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name,
      description: page.desc,
      url,
      provider: {
        '@type': 'Organization',
        name: 'Flare Technologies',
        url: `${SITE}/`,
      },
      ...(page.area
        ? {
            areaServed: {
              '@type': 'Country',
              name: page.area === 'AE' ? 'United Arab Emirates' : 'India',
            },
          }
        : {}),
    })
  }

  if (page.faqs && page.faqs.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    })
  }

  return jsonLd
}

export default function InnerPage({ page }: Props) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageJsonLd(page)).replace(/</g, '\\u003c'),
        }}
      />
      <HeroInner page={page} />
      {page.sections && <Sections sections={page.sections} />}
      {page.faqs && <FaqSection faqs={page.faqs} />}
      {page.related && <RelatedSection related={page.related} />}
      <CtaBand />
    </>
  )
}
