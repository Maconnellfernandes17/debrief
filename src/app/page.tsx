import { redirect } from 'next/navigation';
import { getVerifiedSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function Home() {
  redirect((await getVerifiedSession()) ? '/app' : '/login');
}
