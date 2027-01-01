import { getLocale } from '@/lib/content';
import SiteLayout, { icons } from '@/components/SiteLayout';
import { stories } from '@/lib/stories';

export const metadata = { icons };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(stories).map(locale => ({ locale }));

export default async function Layout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return <SiteLayout lang={getLocale((await params).locale)}>{children}</SiteLayout>;
}
