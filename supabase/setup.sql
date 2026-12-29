-- EM-Move: one account-scoped state document with a revision for optimistic concurrency.
-- Run once in your personal Supabase project's SQL Editor.
create table if not exists public.em_move_user_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  revision bigint not null default 1 check (revision > 0),
  updated_at timestamptz not null default now(),
  constraint em_move_data_object check (jsonb_typeof(data) = 'object')
);

alter table public.em_move_user_state enable row level security;

create policy "Read only my fitness data"
  on public.em_move_user_state for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Create only my fitness data"
  on public.em_move_user_state for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Update only my fitness data"
  on public.em_move_user_state for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

revoke all on public.em_move_user_state from anon;
grant select, insert, update on public.em_move_user_state to authenticated;
