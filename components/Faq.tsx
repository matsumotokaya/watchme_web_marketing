import JsonLd from './JsonLd';
import Link from 'next/link';
import { meta, origin, pathFor, type Locale } from '@/lib/site';
import { ui } from '@/lib/ui';
import * as ja from '@/lib/faq-ja';
import * as en from '@/lib/faq-en';
import * as ko from '@/lib/faq-ko';
import * as hant from '@/lib/faq-zh-Hant';
import * as hans from '@/lib/faq-zh-Hans';
import styles from './Faq.module.css';

const copy = { ja, en, ko, 'zh-Hant': hant, 'zh-Hans': hans };

export function faqMetadata(lang: Locale) {
  return meta(lang, 'faq', ui.faq[lang] + ' | WatchMe', copy[lang].title);
}

export default function Faq({ lang }: { lang: Locale }) {
  const { FAQ, title } = copy[lang];
  return (
    <main className={styles.page}>
      <JsonLd data={{ '@type': 'FAQPage', url: origin + pathFor(lang, 'faq'), inLanguage: lang,
        mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q,
          acceptedAnswer: { '@type': 'Answer', text: a } })),
      }} />
      <h1>{ui.faq[lang]}</h1>
      <p>{title}</p>
      {FAQ.map(({ q, a }, index) => (
        <details key={q} open={index === 0}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <Link href={pathFor(lang, 'contact')}>{ui.contact[lang]} <span aria-hidden="true">→</span></Link>
    </main>
  );
}
