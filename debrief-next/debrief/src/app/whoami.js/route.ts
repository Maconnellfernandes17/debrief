import { getVerifiedSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// A tiny script the app page loads first, so it knows who is signed in before anything else runs.
export async function GET() {
  const s = await getVerifiedSession();
  const me = s ? { id: s.id, name: s.name, email: s.email } : null;
  return new Response(`window.__me=${JSON.stringify(me).replace(/</g, '\\u003c')};`, {
    headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
