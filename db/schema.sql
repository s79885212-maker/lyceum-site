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

-- Admin panel foydalanuvchilari. Parolning oʻzi saqlanmaydi, faqat uning xeshi (scrypt)
create table if not exists admin_users (
  id bigint generated always as identity primary key,
  login text not null unique,
  name text not null,
  password_hash text not null,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

-- Kirish seanslari: brauzerdagi kalitning faqat xeshi saqlanadi
create table if not exists admin_sessions (
  token_hash text primary key,
  user_id bigint not null references admin_users (id) on delete cascade,
  expires_at timestamptz not null
);

-- Xato parol urinishlari (parolni tanlab topishdan himoya)
create table if not exists admin_attempts (
  id bigint generated always as identity primary key,
  bucket text not null,
  at timestamptz not null default now()
);

create index if not exists admin_attempts_idx on admin_attempts (bucket, at);

-- Ishdan ketgan xodim oʻchirilmaydi, faqat kirishi yopiladi (tarixda ismi qoladi)
alter table admin_users add column if not exists active boolean not null default true;

-- Bir martalik havolalar: yangi xodim (user_id boʻsh) yoki parolni tiklash. Havoladagi kalitning faqat xeshi saqlanadi
create table if not exists admin_invites (
  token_hash text primary key,
  name text not null,
  user_id bigint references admin_users (id) on delete cascade,
  expires_at timestamptz not null
);
