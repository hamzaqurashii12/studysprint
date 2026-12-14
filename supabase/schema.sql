-- StudySprint database schema
-- Run once in Supabase: SQL Editor -> New query -> paste this file -> Run.
-- Safe to run again: every statement skips objects that already exist.

create table if not exists public.decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);

create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks (id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

-- Makes "all cards in this deck" fast (deck page, study mode, box counts).
create index if not exists cards_deck_id_idx on public.cards (deck_id);

-- Lock both tables: no access from the browser.
-- With row level security on and no policies, the publishable (anon) key
-- can't read or write anything. Only our server, using the secret key, can.
alter table public.decks enable row level security;
alter table public.cards enable row level security;

-- The secret key acts as the service_role. Grant it access explicitly so the
-- app keeps working even if new tables are not exposed to the API by default.
grant select, insert, update, delete on table public.decks to service_role;
grant select, insert, update, delete on table public.cards to service_role;
