-- Reference copy. The app creates these tables itself on first use.
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text not null,
  password_hash text not null,
  failed_logins int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists items (
  user_id uuid not null references users(id) on delete cascade,
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
create table if not exists board (
  user_id uuid primary key references users(id) on delete cascade,
  data jsonb not null,
  at bigint not null
);
create table if not exists ai_usage (
  user_id uuid not null references users(id) on delete cascade,
  day date not null,
  n int not null default 0,
  primary key (user_id, day)
);
