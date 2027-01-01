import Faq, { faqMetadata } from '@/components/Faq';

export const metadata = faqMetadata('ja');

export default function FaqPage() {
  return <Faq lang="ja" />;
}
