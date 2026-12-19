-- Admin panel maʼlumotlar bazasi. Har bir deploy oldidan ishga tushadi (scripts/migrate.mjs),
-- shuning uchun faqat "if not exists" bilan yoziladi va mavjud maʼlumotga tegmaydi.

-- Saytning oʻzgartirilgan boʻlimlari. Boʻlim bu yerda boʻlmasa, koddagi asl matn koʻrsatiladi.
create table if not exists content (
  key text primary key,
  data jsonb not null,
  version integer not null default 1,
  updated_at timestamptz not null default now(),
  updated_by text
);

-- Har bir saqlashning nusxasi — xato boʻlsa, oldingi holatga qaytarish uchun
create table if not exists content_history (
  id bigint generated always as identity primary key,
  key text not null,
  data jsonb,
  version integer not null,
  saved_at timestamptz not null default now(),
  saved_by text
);

create index if not exists content_history_key_idx on content_history (key, id desc);
