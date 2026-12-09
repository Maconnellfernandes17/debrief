import { redirect } from 'next/navigation';
import { getVerifiedSession } from '@/lib/auth';
import AuthForm from './AuthForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Sign in · Debrief' };

export default async function Login() {
  if (await getVerifiedSession()) redirect('/app');
  return <AuthForm />;
}
