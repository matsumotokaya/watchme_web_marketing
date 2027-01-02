import Pricing, { pricingMetadata } from '@/components/Pricing';

export const metadata = pricingMetadata('ja');

export default function PricingPage() {
  return <Pricing lang="ja" />;
}
