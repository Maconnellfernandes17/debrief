import { NextRequest } from 'next/server';
import { clearSession } from '@/lib/auth';
import { fail, json, sameOrigin } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return fail(403, 'Request blocked.', 'forbidden');
  await clearSession();
  return json({ ok: true });
}
