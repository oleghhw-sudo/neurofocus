-- Books
create table if not exists books (
  id text primary key,
  title text not null,
  created_at timestamptz default now()
);

-- Chapters (ordered within a book)
create table if not exists chapters (
  id text primary key,
  book_id text not null references books(id) on delete cascade,
  title text not null,
  sort_order int not null default 0
);

create index if not exists idx_chapters_book on chapters(book_id, sort_order);

-- Paragraphs (ordered within a chapter)
create table if not exists paragraphs (
  id text primary key,
  chapter_id text not null references chapters(id) on delete cascade,
  text text not null,
  mood text not null default 'calm',
  intensity int not null default 1,
  sort_order int not null default 0
);

create index if not exists idx_paragraphs_chapter on paragraphs(chapter_id, sort_order);

-- RLS: allow authenticated reads
alter table books enable row level security;
alter table chapters enable row level security;
alter table paragraphs enable row level security;

create policy "Books are readable by authenticated users"
  on books for select to authenticated using (true);

create policy "Chapters are readable by authenticated users"
  on chapters for select to authenticated using (true);

create policy "Paragraphs are readable by authenticated users"
  on paragraphs for select to authenticated using (true);
