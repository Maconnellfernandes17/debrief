import { query } from '@/lib/db';
import { fail, json, readJson, withUser } from '@/lib/api';

export const dynamic = 'force-dynamic';

const ID = /^[A-Za-z0-9_\-]{1,120}$/;
const MAX_ITEM = 700_000; // a profile photo is about 250 KB of text

export const PUT = withUser<{ id: string }>(async (req, user, { id }) => {
  if (!ID.test(id)) return fail(400, 'Bad item id.');
  const data = await readJson(req, MAX_ITEM);
  if (!data || typeof data !== 'object' || Array.isArray(data) || typeof data.kind !== 'string') {
    return fail(400, 'That item is not valid or is too large.');
  }
  data.id = id;
  delete data._synced;
  await query(
    `insert into items (user_id, id, data, updated_at) values ($1, $2, $3::jsonb, now())
     on conflict (user_id, id) do update set data = excluded.data, updated_at = now()`,
    [user.id, id, JSON.stringify(data)],
  );
  return json({ ok: true });
});

export const DELETE = withUser<{ id: string }>(async (_req, user, { id }) => {
  if (!ID.test(id)) return fail(400, 'Bad item id.');
  await query('delete from items where user_id = $1 and id = $2', [user.id, id]);
  return json({ ok: true });
});
