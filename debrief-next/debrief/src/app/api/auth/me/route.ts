import { getSession } from '@/lib/auth';
import { fail, json } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function GET() {
  const s = await getSession();
  if (!s) return fail(401, 'Please sign in.', 'not_signed_in');
  return json({ id: s.id, name: s.name, email: s.email });
}
