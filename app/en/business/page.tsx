import Business, { businessMetadata } from '@/components/Business';

export const metadata = businessMetadata('en');

export default function BusinessPage() {
  return <Business lang="en" />;
}
