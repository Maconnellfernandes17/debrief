import { json, withUser } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const GET = withUser(async () => json({ enabled: Boolean(process.env.ANTHROPIC_API_KEY), images: 6 }));
