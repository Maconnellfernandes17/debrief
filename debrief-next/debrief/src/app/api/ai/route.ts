import Anthropic from '@anthropic-ai/sdk';
import { query } from '@/lib/db';
import { fail, json, readJson, withUser } from '@/lib/api';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const MAIN = () => process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5';
const QUICK = () => process.env.ANTHROPIC_MODEL_QUICK || 'claude-haiku-5-5';
const DATA_URL = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/;

function parseJson(text: string): unknown {
  const a = text.indexOf('{');
  const b = text.lastIndexOf('}');
  if (a < 0 || b <= a) throw new Error('no json');
  return JSON.parse(text.slice(a, b + 1));
}

export const POST = withUser(async (req, user) => {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return fail(503, 'AI features are switched off.', 'not_granted');
  const b = await readJson(req, 4_000_000);
  if (!b || typeof b.prompt !== 'string' || !b.prompt.trim() || b.prompt.length > 30_000) {
    return fail(400, 'Bad request.');
  }
  const imgs: string[] = Array.isArray(b.images) ? b.images.slice(0, 6) : [];
  const blocks: any[] = [];
  for (const d of imgs) {
    const m = typeof d === 'string' && d.length < 1_500_000 ? DATA_URL.exec(d) : null;
    if (!m) return fail(400, 'Images must be JPEG, PNG or WebP.', 'images_unavailable');
    blocks.push({ type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } });
  }
  blocks.push({ type: 'text', text: b.prompt });

  // Daily cap per person, so a loop or a stolen login can't run up the bill.
  const limit = Math.max(1, Number(process.env.AI_DAILY_LIMIT) || 150);
  const used = await query(
    `insert into ai_usage (user_id, day, n) values ($1, current_date, 1)
     on conflict (user_id, day) do update set n = ai_usage.n + 1 returning n`,
    [user.id],
  );
  if (Number(used[0]?.n) > limit) return fail(429, 'Daily AI limit reached.', 'rate_limited');

  const client = new Anthropic({ apiKey: key });
  const model = b.tier === 'quick' ? QUICK() : MAIN();
  const params = { model, max_tokens: b.json ? 2048 : 1500, messages: [{ role: 'user' as const, content: blocks }] };

  try {
    if (b.json) {
      const res = await client.messages.create(params);
      const text = res.content.map((c) => (c.type === 'text' ? c.text : '')).join('');
      try {
        return json({ json: parseJson(text) });
      } catch {
        return fail(502, 'The reply could not be read.', 'bad_json');
      }
    }
    const stream = client.messages.stream(params);
    const enc = new TextEncoder();
    const body = new ReadableStream({
      async start(controller) {
        try {
          for await (const ev of stream) {
            if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') {
              controller.enqueue(enc.encode(ev.delta.text));
            }
          }
          controller.close();
        } catch (e) {
          controller.error(e);
        }
      },
      cancel() {
        stream.abort();
      },
    });
    return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  } catch (e: any) {
    console.error('anthropic error', e?.status, e?.message);
    if (e?.status === 429 || e?.status === 529) return fail(429, 'Claude is busy. Try again soon.', 'rate_limited');
    return fail(502, 'Claude could not be reached.', 'upstream_error');
  }
});
