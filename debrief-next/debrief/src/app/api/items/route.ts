import { NextRequest } from 'next/server';
import { query } from '@/lib/db';
import { json, withUser } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const GET = withUser(async (req: NextRequest, user) => {
  // ?meta=1 returns only ids and edit times, so a device can check for changes cheaply.
  if (req.nextUrl.searchParams.get('meta')) {
    const rows = await query("select id, data->>'updated' as v from items where user_id = $1", [user.id]);
    return json(rows.map((r) => ({ id: r.id, v: r.v })));
  }
  const rows = await query('select id, data from items where user_id = $1', [user.id]);
  return json(rows.map((r) => ({ id: r.id, data: r.data })));
});
