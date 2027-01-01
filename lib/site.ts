import type { Metadata } from 'next';

export const locales = ['ja', 'en'] as const;
export type Locale = typeof locales[number];
export const pages = ['', 'guide', 'company', 'about', 'use-cases', 'contact', 'terms', 'privacy'] as const;
type Page = typeof pages[number];
export const origin = 'https://hey-watch.me';
export const preference = 'wm-language';
export const pathFor = (lang: Locale, page: string) => (lang === 'ja' ? '/' : '/' + lang + '/') + page;
export const alternatives = (page: Page) => Object.fromEntries(
  locales.map(lang => [lang, origin + pathFor(lang, page)])
);

export function meta(lang: Locale, page: Page, title: string, description: string): Metadata {
  const languages = alternatives(page);
  const url = languages[lang];
  return {
    title, description,
    alternates: { canonical: url, languages },
    openGraph: {
      title, description, url, siteName: 'WatchMe', type: 'website',
      locale: lang === 'ja' ? 'ja_JP' : 'en_US',
      images: [{ url: origin + '/images/lp/hero_family.png', width: 960, height: 1200, alt: 'WatchMe' }],
    },
  };
}
