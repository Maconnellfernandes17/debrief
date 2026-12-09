import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { query } from './db';

export const COOKIE = 'debrief_session';
const MAX_AGE = 60 * 60 * 24 * 30;

function key() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) {
    if (process.env.NODE_ENV === 'production') throw new Error('AUTH_SECRET is missing or too short.');
    return new TextEncoder().encode('dev-only-secret-change-me-please');
  }
  return new TextEncoder().encode(s);
}

export type Session = { id: string; name: string; email: string };

export async function setSession(u: Session) {
  const token = await new SignJWT({ name: u.name, email: u.email })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(u.id)
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(key());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE,
  });
}

export async function clearSession() {
  (await cookies()).set(COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
}

export async function getSession(): Promise<Session | null> {
  const t = (await cookies()).get(COOKIE)?.value;
  if (!t) return null;
  try {
    const { payload } = await jwtVerify(t, key(), { algorithms: ['HS256'] });
    if (!payload.sub) return null;
    return { id: payload.sub, name: String(payload.name ?? ''), email: String(payload.email ?? '') };
  } catch {
    return null;
  }
}

/** Like getSession, but also checks the account still exists (e.g. it was deleted on another device). */
export async function getVerifiedSession(): Promise<Session | null> {
  const s = await getSession();
  if (!s) return null;
  try {
    const rows = await query('select 1 from users where id = $1', [s.id]);
    return rows.length ? s : null;
  } catch {
    return s; // the database is unreachable: don't sign people out for that
  }
}
