import { NextRequest, NextResponse } from 'next/server';
import { getSession, Session } from './auth';

export function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

export function fail(status: number, error: string, code?: string) {
  return json({ error, code: code ?? `http_${status}` }, status);
}

/** Block cross-site form posts: a browser request that names an origin must name this site. */
export function sameOrigin(req: NextRequest) {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try {
    const host = new URL(origin).host;
    return host === req.headers.get('host') || host === req.headers.get('x-forwarded-host');
  } catch {
    return false;
  }
}

type Ctx<P> = { params: Promise<P> };

export function withUser<P = Record<string, never>>(
  handler: (req: NextRequest, user: Session, params: P) => Promise<Response>,
) {
  return async (req: NextRequest, ctx: Ctx<P>) => {
    if (req.method !== 'GET' && !sameOrigin(req)) return fail(403, 'Request blocked.', 'forbidden');
    const user = await getSession();
    if (!user) return fail(401, 'Please sign in.', 'not_signed_in');
    try {
      return await handler(req, user, await ctx.params);
    } catch (e: any) {
      if (e?.code === '23503') return fail(401, 'Please sign in.', 'not_signed_in'); // account no longer exists
      console.error(e);
      return fail(500, 'Something went wrong on the server.', 'server_error');
    }
  };
}

export async function readJson(req: NextRequest, maxBytes: number): Promise<any | null> {
  const text = await req.text();
  if (text.length > maxBytes) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
