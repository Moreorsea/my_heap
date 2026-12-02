-- Запустить в Supabase → SQL Editor после prisma migrate deploy.
-- Доступ только для залогиненных пользователей (личный архив).

alter table public.media enable row level security;
alter table public.tags enable row level security;
alter table public.media_tags enable row level security;
alter table public.books enable row level security;
alter table public.articles enable row level security;
alter table public.notes enable row level security;

drop policy if exists "authenticated all media" on public.media;
create policy "authenticated all media" on public.media
  for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all tags" on public.tags;
create policy "authenticated all tags" on public.tags
  for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all media_tags" on public.media_tags;
create policy "authenticated all media_tags" on public.media_tags
  for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all books" on public.books;
create policy "authenticated all books" on public.books
  for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all articles" on public.articles;
create policy "authenticated all articles" on public.articles
  for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all notes" on public.notes;
create policy "authenticated all notes" on public.notes
  for all to authenticated using (true) with check (true);
