import { createHash } from 'node:crypto';
import type { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';
// Exact egress match only. Rotate when the office connection changes.
const internal = 'bcd410b4b0fbef209f33bdef5257787c6ea8bf3c22fb0a0c0d0210933be525b0';

export function GET(req: NextRequest) {
  const ip = (req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for') || '')
    .split(',')[0].trim().replace(/^::ffff:/, '');
  const enabled = process.env.VERCEL_ENV === 'production'
    && req.headers.get('host') === 'hey-watch.me'
    && req.cookies.get('wm-analytics')?.value === 'yes'
    && !!ip && createHash('sha256').update(ip).digest('hex') !== internal;
  return Response.json({ enabled }, { headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' } });
}
