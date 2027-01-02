import type { Metadata } from 'next';

export const locales = ['ja', 'en', 'zh-Hant', 'zh-Hans', 'ko'] as const;
export type Locale = typeof locales[number];
export const languageNames = { ja: '日本語', en: 'English', 'zh-Hant': '繁體中文', 'zh-Hans': '简体中文', ko: '한국어' };
export const languageLabels = { ja: 'JA', en: 'EN', 'zh-Hant': '繁中', 'zh-Hans': '简中', ko: 'KO' };
const ogLocales = { ja: 'ja_JP', en: 'en_US', 'zh-Hant': 'zh_TW', 'zh-Hans': 'zh_CN', ko: 'ko_KR' };
export const pages = ['', 'guide', 'resources', 'faq', 'pricing', 'business', 'company', 'about', 'use-cases', 'contact', 'terms', 'privacy'] as const;
export type Page = typeof pages[number];
export const origin = 'https://hey-watch.me';
export const preference = 'wm-language';
export const pathFor = (lang: Locale, page: string) => (lang === 'ja' ? '/' : '/' + lang + '/') + page;
export const alternatives = (page: Page) => Object.fromEntries(
  [...locales.map(lang => [lang, origin + pathFor(lang, page)]), ['x-default', origin + pathFor('ja', page)]]
);

export function meta(lang: Locale, page: Page, title: string, description: string): Metadata {
  const languages = alternatives(page);
  const url = languages[lang];
  const images = [{ url: origin + '/images/og/' + lang + '.jpg', width: 1200, height: 630, alt: 'WatchMe' }];
  return {
    title, description,
    alternates: { canonical: url, languages },
    twitter: { card: 'summary_large_image', title, description, images },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: {
      title, description, url, siteName: 'WatchMe', type: 'website',
      locale: ogLocales[lang],
      alternateLocale: locales.filter(l => l !== lang).map(l => ogLocales[l]),
      images,
    },
  };
}
