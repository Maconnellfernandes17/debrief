import bcrypt from 'bcryptjs';
import { query } from '@/lib/db';
import { clearSession } from '@/lib/auth';
import { fail, json, readJson, withUser } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const POST = withUser(async (req, user) => {
  const b = await readJson(req, 1000);
  const password = String(b?.password ?? '').slice(0, 200);
  const rows = await query('select password_hash from users where id = $1', [user.id]);
  if (!rows.length || !(await bcrypt.compare(password, rows[0].password_hash))) {
    return fail(401, 'That password is wrong.', 'bad_login');
  }
  await query('delete from users where id = $1', [user.id]); // items, board and usage cascade
  await clearSession();
  return json({ ok: true });
});
