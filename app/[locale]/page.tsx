import Home from '@/components/Home';
import { meta } from '@/lib/site';
import { content, getLocale } from '@/lib/content';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = getLocale((await params).locale);
  const t = content[locale];
  return meta(locale, '', 'WatchMe | ' + t.home, t.company.body[1]);
}

export default async function Page({ params }: Props) {
  return <Home lang={getLocale((await params).locale)} />;
}
