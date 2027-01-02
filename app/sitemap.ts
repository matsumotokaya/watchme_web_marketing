import type { MetadataRoute } from 'next';
import articles from '@/lib/case-articles.json';
import { alternatives, locales, pages, origin } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const shared = pages.flatMap(page => {
    const languages = alternatives(page);
    return locales.map(lang => ({ url: languages[lang], alternates: { languages } }));
  });
  return [...shared, ...articles.map(({ slug }) => ({ url: origin + '/use-cases/' + slug }))];
}
