-- Run this in your Supabase SQL editor to create the blog_posts table
-- and add the author social-link columns (safe to run repeatedly).

create table if not exists blog_posts (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  title         text not null,
  excerpt       text not null default '',
  blocks        jsonb not null default '[]',      -- [{type:'section',heading,body} | {type:'faq',question,answer}]
  cover_image   text,
  author        text not null default 'Flare Technologies',
  published_at  timestamptz not null default now(),
  category      text not null default 'General',
  meta_title    text,
  meta_desc     text,
  og_image      text,
  published     boolean not null default false,
  created_at    timestamptz not null default now()
);

-- Author social links shown on the blog post and listing pages.
alter table blog_posts add column if not exists author_linkedin   text;
alter table blog_posts add column if not exists company_linkedin  text;
alter table blog_posts add column if not exists company_instagram text;
alter table blog_posts add column if not exists cover_image_alt   text;
alter table blog_posts add column if not exists updated_at        timestamptz;
alter table blog_posts add column if not exists primary_keyword   text;

-- Allow public read of published posts (no auth required).
alter table blog_posts enable row level security;
drop policy if exists "Public can read published posts" on blog_posts;
create policy "Public can read published posts"
  on blog_posts for select
  using (published = true);

-- Service role key (used server-side) bypasses RLS automatically.
-- No insert/update/delete policy needed for the public; the API routes enforce admin-cookie auth.
