import Business, { businessMetadata } from '@/components/Business';

export const metadata = businessMetadata('ja');

export default function BusinessPage() {
  return <Business lang="ja" />;
}
