import { NextRequest, NextResponse } from 'next/server';
import { locales, preference } from './lib/site';

function browserLanguage(value: string) {
  const [first] = value.split(',').map(entry => {
    const [tag, weight] = entry.trim().split(/\s*;\s*q=/i);
    return { tag: tag.toLowerCase(), q: Number(weight ?? 1) };
  }).filter(item => item.q > 0).sort((a, b) => b.q - a.q);
  const [language, ...parts] = first?.tag.split('-') ?? [];
  if (language === 'zh') {
    if (parts.includes('hant')) return 'zh-Hant';
    if (parts.includes('hans')) return 'zh-Hans';
    return parts.some(p => ['tw', 'hk', 'mo'].includes(p)) ? 'zh-Hant' : 'zh-Hans';
  }
  return language === 'ja' || language === 'ko' ? language : 'en';
}

export function middleware(req: NextRequest) {
  const url = new URL(req.url);
  // Preserve the loopback origin when Next normalizes it to localhost.
  if (req.headers.get('host') === '127.0.0.1:' + url.port) url.hostname = '127.0.0.1';
  // Keep Next's existing slashless Japanese URLs. Locale home pages end in a slash.
  if (url.pathname !== '/') {
    const path = url.pathname.replace(/\/+$/, '');
    const canonical = locales.some(code => path === '/' + code && code !== 'ja') ? path + '/' : path;
    if (canonical === url.pathname) return NextResponse.next();
    url.pathname = canonical;
    return NextResponse.redirect(url, 308);
  }

  const saved = req.cookies.get(preference)?.value;
  const explicit = url.searchParams.get('lang');
  const accept = req.headers.get('accept-language');
  const internal = req.headers.get('referer')?.startsWith(url.origin + '/');
  const crawler = /bot|crawler|spider|facebookexternalhit|slurp/i.test(req.headers.get('user-agent') ?? '');
  const lang = locales.find(l => l === explicit)
    ?? (internal || crawler || req.headers.has('rsc') ? 'ja' : undefined)
    ?? locales.find(l => l === saved)
    ?? (accept ? browserLanguage(accept) : 'ja');

  url.pathname = '/' + lang + '/';
  const response = lang === 'ja' ? NextResponse.next() : NextResponse.redirect(url, 307);
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.append('Vary', 'Accept-Language, Cookie, Referer, User-Agent');
  return response;
}

export const config = { matcher: ['/', '/use-cases/:slug', '/(en|zh-Hant|zh-Hans|ko)/:path*', '/(about|company|contact|guide|faq|pricing|business|resources|privacy|terms|use-cases)'] };
