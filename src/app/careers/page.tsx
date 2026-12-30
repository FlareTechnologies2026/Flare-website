import type { Metadata } from 'next'
import { BY_SLUG } from '@/lib/content'
import { getVacancies } from '@/lib/vacancyStore'
import CareersClient from '@/components/CareersClient'

const page = BY_SLUG['careers']

export const metadata: Metadata = {
  alternates: { canonical: '/careers/' },
  title: page.title,
  description: page.desc,
  openGraph: { title: page.title, description: page.desc, images: ['/assets/og-image.png'] },
}

export const revalidate = 0 // never cache - always fetch fresh from Supabase

export default async function CareersPage() {
  const vacancies = await getVacancies(true) // only open roles
  return <CareersClient page={page} vacancies={vacancies} />
}
