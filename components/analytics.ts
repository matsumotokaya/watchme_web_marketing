import { APP_STORE_URL } from '@/lib/app';
import { origin } from '@/lib/site';

const id = 'G-J2HS0KFB0K';
const disabled = 'ga-disable-G-J2HS0KFB0K';
const automated = /bot|spider|crawler|headless|playwright|puppeteer|selenium|lighthouse|GPTUser|ChatGPT|Claude|anthropic|perplexity|codex|openai|GoogleOther|AI-Agent|facebookexternalhit/i;
let previous = '';
let loaded = false;

function tag(...args: unknown[]) {
  const w = window as Window & { dataLayer?: unknown[] };
  // gtag consumes the arguments object, not an array.
  void args;
  (w.dataLayer ??= []).push(arguments);
}

export function stop() {
  Object.assign(window, { [disabled]: true });
  previous = '';
  for (const cookie of document.cookie.split('; ')) {
    const key = cookie.split('=')[0];
    if (/^_ga(?:_|$)/.test(key)) document.cookie = key + '=; Path=/; Max-Age=0; Secure';
  }
}

export async function measure(path: string, signal: AbortSignal) {
  if (location.origin !== origin || navigator.webdriver || automated.test(navigator.userAgent)
    || document.cookie.includes('wm-internal=1') || path === previous) return;
  const response = await fetch('/api/analytics', { cache: 'no-store', signal });
  if (!response.ok || !(await response.json()).enabled || signal.aborted
    || !document.cookie.split('; ').includes('wm-analytics=yes') || previous === path) return;

  Object.assign(window, { [disabled]: false });
  const page_location = origin + path;
  const page_referrer = previous ? origin + previous : document.referrer ? new URL(document.referrer).origin : '';
  if (!loaded) {
    loaded = true;
    tag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied' });
    // Google tag containers may auto-configure during 'js', before 'config'.
    const config = { send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, cookie_domain: 'none',
      cookie_expires: 15552000, cookie_update: false, page_location, page_referrer };
    tag('set', config);
    tag('js', new Date());
    tag('config', id, config);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  tag('event', 'page_view', { page_location, page_referrer, page_title: document.title });
  previous = path;
}

export function trackStoreClick(placement: 'menu' | 'hero' | 'start' | 'footer') {
  // previous is set only after the production, consent and IP checks pass.
  const cookies = document.cookie.split('; ');
  if (!previous || previous !== location.pathname || !cookies.includes('wm-analytics=yes')
    || cookies.includes('wm-internal=1')) return;
  tag('event', 'app_store_click', {
    send_to: id, page_location: origin + previous, page_title: document.title,
    link_url: APP_STORE_URL, link_domain: 'apps.apple.com',
    link_id: 'app_store_' + placement, site_language: document.documentElement.lang,
  });
}
