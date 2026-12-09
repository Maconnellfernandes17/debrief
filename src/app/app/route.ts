import { NextResponse } from 'next/server';
import { getVerifiedSession } from '@/lib/auth';
import { renderApp } from '@/legacy/template';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  if (!(await getVerifiedSession())) return NextResponse.redirect(new URL('/login', req.url));
  return new Response(renderApp(process.env.NEXT_PUBLIC_ASSET_V || '1'), {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' },
  });
}
