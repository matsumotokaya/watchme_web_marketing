import type { MetadataRoute } from 'next';
import { alternatives, locales, pages } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(page => {
    const languages = alternatives(page);
    return locales.map(lang => ({ url: languages[lang], alternates: { languages } }));
  });
}
