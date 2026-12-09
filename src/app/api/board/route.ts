import { query } from '@/lib/db';
import { fail, json, readJson, withUser } from '@/lib/api';

export const dynamic = 'force-dynamic';

const SPORTS = ['football', 'badminton', 'volleyball', 'gym'];
const num = (v: unknown) => {
  const n = Math.floor(Number(v));
  return Number.isFinite(n) && n >= 0 && n < 100000 ? n : 0;
};
const counts = (o: any) => ({ w: num(o?.w), m: num(o?.m), t: num(o?.t) });

/** Keep only names and session counts. Nothing else a client sends is stored. */
function clean(body: any) {
  const profiles: Record<string, unknown> = {};
  const src = body && typeof body.profiles === 'object' && body.profiles ? body.profiles : {};
  for (const [k, p] of Object.entries(src).slice(0, 12) as [string, any][]) {
    if (!/^[A-Za-z0-9_\-]{1,60}$/.test(k) || !p || typeof p !== 'object') continue;
    const sports: Record<string, unknown> = {};
    for (const s of SPORTS) sports[s] = counts(p.sports?.[s]);
    profiles[k] = { name: String(p.name ?? 'Athlete').slice(0, 40) || 'Athlete', ...counts(p), sports };
  }
  return profiles;
}

export const GET = withUser(async () => {
  const rows = await query('select user_id, data, at from board order by at desc limit 500');
  return json(rows.map((r) => ({ id: r.user_id, data: { ...r.data, at: Number(r.at) } })));
});

export const PUT = withUser(async (req, user) => {
  const b = await readJson(req, 20_000);
  if (!b || typeof b !== 'object') return fail(400, 'Bad board data.');
  const profiles = clean(b);
  if (!Object.keys(profiles).length) return fail(400, 'Nothing to share.');
  const at = Date.now();
  await query(
    `insert into board (user_id, data, at) values ($1, $2::jsonb, $3)
     on conflict (user_id) do update set data = excluded.data, at = excluded.at`,
    [user.id, JSON.stringify({ profiles }), at],
  );
  return json({ ok: true, at });
});

export const DELETE = withUser(async (_req, user) => {
  await query('delete from board where user_id = $1', [user.id]);
  return json({ ok: true });
});
