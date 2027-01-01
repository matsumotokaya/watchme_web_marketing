import SiteLayout, { icons } from '@/components/SiteLayout';

export const metadata = { icons };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="ja">{children}</SiteLayout>;
}
