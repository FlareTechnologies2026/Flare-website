import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder'

if (url.includes('placeholder') || key === 'placeholder') {
  console.warn(
    '[supabase] NEXT_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not set. ' +
    'Blog posts, vacancies and applications will be empty until they are added to .env.local (see .env.example).'
  )
}

export const supabase = createClient(url, key)
