import Pricing, { pricingMetadata } from '@/components/Pricing';

export const metadata = pricingMetadata('en');

export default function PricingPage() {
  return <Pricing lang="en" />;
}
