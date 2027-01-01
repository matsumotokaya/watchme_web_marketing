import SiteLayout, { icons } from '@/components/SiteLayout';

export const metadata = {
  icons,
  verification: { google: 'h-Lr9X4PLKBX-_GRrVvsYREF7Jz5LUbTzA7KaS1IwZc' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="ja">{children}</SiteLayout>;
}
