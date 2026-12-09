import { neon } from '@neondatabase/serverless';

type Row = Record<string, any>;
type Runner = (text: string, params?: unknown[]) => Promise<Row[]>;

const g = globalThis as unknown as { __runner?: Runner; __ready?: Promise<void> };

async function makeRunner(): Promise<Runner> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set. Add your Neon connection string.');
  if (url.startsWith('pglite://')) {
    // Local development without any database server.
    const { PGlite } = await import('@electric-sql/pglite');
    const db = new PGlite(url.replace('pglite://', '') || '.pglite');
    return async (text, params) => (await db.query(text, params as any[])).rows as Row[];
  }
  const sql = neon(url);
  return async (text, params) => (await sql.query(text, (params ?? []) as any[])) as Row[];
}

const SCHEMA = [
  `create table if not exists users (
     id uuid primary key default gen_random_uuid(),
     email text not null unique,
     name text not null,
     password_hash text not null,
     failed_logins int not null default 0,
     locked_until timestamptz,
     created_at timestamptz not null default now()
   )`,
  `create table if not exists items (
     user_id uuid not null references users(id) on delete cascade,
     id text not null,
     data jsonb not null,
     updated_at timestamptz not null default now(),
     primary key (user_id, id)
   )`,
  `create table if not exists board (
     user_id uuid primary key references users(id) on delete cascade,
     data jsonb not null,
     at bigint not null
   )`,
  `create table if not exists ai_usage (
     user_id uuid not null references users(id) on delete cascade,
     day date not null,
     n int not null default 0,
     primary key (user_id, day)
   )`,
];

async function ensureSchema(run: Runner) {
  if (!g.__ready) {
    g.__ready = (async () => {
      for (const stmt of SCHEMA) await run(stmt);
    })().catch((e) => {
      g.__ready = undefined;
      throw e;
    });
  }
  return g.__ready;
}

/** Run one SQL statement with $1, $2 parameters. Creates the tables on first use. */
export async function query(text: string, params: unknown[] = []): Promise<Row[]> {
  if (!g.__runner) g.__runner = await makeRunner();
  await ensureSchema(g.__runner);
  return g.__runner(text, params);
}
