import { BY_SLUG } from '@/lib/content'
import InnerPage from '@/components/InnerPage'
import type { Metadata } from 'next'

const page = BY_SLUG['dubai/b2b-marketing-agency']

export const metadata: Metadata = {
  alternates: { canonical: '/dubai/b2b-marketing-agency/' },
  title: page.title,
  description: page.desc,
  openGraph: { title: page.title, description: page.desc, images: ['/assets/og-image.png'] },
}

export default function Page() {
  return <InnerPage page={page} />
}
