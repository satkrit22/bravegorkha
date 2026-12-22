-- Run this once in the Supabase SQL editor.

create extension if not exists "pgcrypto";

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('application', 'employer', 'contact', 'job_enquiry')),
  payload jsonb not null,
  cv_path text,
  ip_hash text,
  created_at timestamptz not null default now()
);

-- Row level security ON with no policies: only the server (service role key) can read/write.
alter table public.submissions enable row level security;

create index if not exists submissions_kind_created_idx on public.submissions (kind, created_at desc);

-- Private bucket for CVs (no public access).
insert into storage.buckets (id, name, public)
values ('cvs', 'cvs', false)
on conflict (id) do nothing;
