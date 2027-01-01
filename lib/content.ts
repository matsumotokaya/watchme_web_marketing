import { notFound } from 'next/navigation';
import { pages } from './site';
import type { ExtraLocale } from './stories';

import hant from './pages-zh-Hant.json';
import hans from './pages-zh-Hans.json';
import ko from './pages-ko.json';

export const content = { 'zh-Hant': hant, 'zh-Hans': hans, ko };

export const providers: Record<string, string> = {
  ElevenLabs: 'https://elevenlabs.io/privacy-policy',
  Google: 'https://policies.google.com/privacy',
  OpenAI: 'https://openai.com/policies/privacy-policy',
  'Amazon Web Services': 'https://aws.amazon.com/privacy',
  Supabase: 'https://supabase.com/privacy',
  Resend: 'https://resend.com/legal/privacy-policy',
  Apple: 'https://www.apple.com/legal/privacy/',
  Vercel: 'https://vercel.com/legal/privacy-policy',
};

export function getLocale(value: string): ExtraLocale {
  if (value === 'zh-Hant' || value === 'zh-Hans' || value === 'ko') return value;
  notFound();
}

export function getRoute(params: { locale: string; page: string }) {
  const page = pages.find(name => name === params.page);
  if (!page) notFound();
  return { locale: getLocale(params.locale), page };
}
