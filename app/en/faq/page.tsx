import Faq, { faqMetadata } from '@/components/Faq';

export const metadata = faqMetadata('en');

export default function FaqPage() {
  return <Faq lang="en" />;
}
