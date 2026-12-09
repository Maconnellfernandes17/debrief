import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import { query } from '@/lib/db';
import { setSession } from '@/lib/auth';
import { fail, json, readJson, sameOrigin } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return fail(403, 'Request blocked.', 'forbidden');
  const b = await readJson(req, 4000);
  if (!b || typeof b !== 'object') return fail(400, 'Send your name, email and password.');
  const email = String(b.email ?? '').trim().toLowerCase();
  const name = String(b.name ?? '').trim().slice(0, 40);
  const password = String(b.password ?? '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return fail(400, 'Enter a valid email address.');
  if (!name) return fail(400, 'Enter your name.');
  if (password.length < 8) return fail(400, 'Use at least 8 characters for your password.');
  if (password.length > 200) return fail(400, 'That password is too long.');
  const invite = process.env.INVITE_CODE;
  if (invite && String(b.invite ?? '').trim() !== invite) return fail(403, 'Enter the invite code you were given.', 'invite_required');
  try {
    const hash = await bcrypt.hash(password, 10);
    const rows = await query(
      'insert into users (email, name, password_hash) values ($1, $2, $3) on conflict (email) do nothing returning id',
      [email, name, hash],
    );
    if (!rows.length) return fail(409, 'That email already has an account. Sign in instead.', 'email_taken');
    await setSession({ id: rows[0].id, name, email });
    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return fail(500, 'The account could not be created. Try again.', 'server_error');
  }
}
