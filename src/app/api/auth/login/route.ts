import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import { query } from '@/lib/db';
import { setSession } from '@/lib/auth';
import { fail, json, readJson, sameOrigin } from '@/lib/api';

export const dynamic = 'force-dynamic';

// Compared against when the email is unknown, so timing doesn't reveal which emails exist.
const DUMMY = bcrypt.hashSync('not-a-real-password', 10);

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return fail(403, 'Request blocked.', 'forbidden');
  const b = await readJson(req, 4000);
  if (!b || typeof b !== 'object') return fail(400, 'Send your email and password.');
  const email = String(b.email ?? '').trim().toLowerCase();
  const password = String(b.password ?? '').slice(0, 200);
  try {
    const rows = await query(
      'select id, name, email, password_hash, failed_logins, locked_until from users where email = $1',
      [email],
    );
    const u = rows[0];
    if (u?.locked_until && new Date(u.locked_until) > new Date()) {
      return fail(429, 'Too many attempts. Try again in 15 minutes.', 'locked');
    }
    const ok = await bcrypt.compare(password, u?.password_hash ?? DUMMY);
    if (!u || !ok) {
      if (u) {
        await query(
          `update users set
             locked_until = case when failed_logins + 1 >= 8 then now() + interval '15 minutes' else locked_until end,
             failed_logins = case when failed_logins + 1 >= 8 then 0 else failed_logins + 1 end
           where id = $1`,
          [u.id],
        );
      }
      return fail(401, 'The email or password is wrong.', 'bad_login');
    }
    await query('update users set failed_logins = 0, locked_until = null where id = $1', [u.id]);
    await setSession({ id: u.id, name: u.name, email: u.email });
    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return fail(500, 'Sign-in failed. Try again.', 'server_error');
  }
}
