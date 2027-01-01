import Resources, { resourceMetadata } from '@/components/Resources';

export const metadata = resourceMetadata('en');

export default function ResourcesPage() {
  return <Resources lang="en" />;
}
