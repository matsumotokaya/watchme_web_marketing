import Link from 'next/link';
import type { ReactNode } from 'react';
import { numbers } from '@/lib/numbers';
import { type Locale, pathFor } from '@/lib/site';
import { ui } from '@/lib/ui';
import s from './Reference.module.css';

// Follows the text of /company: the public figures with their sources, then who runs WatchMe and how to reach us.
export default function Reference({ lang, children }: { lang: Locale; children: ReactNode }) {
  const t = numbers[lang];
  return (
    <>
      <section className={s.reference} id="numbers" aria-labelledby="numbers-title">
        <p className={s.label}>{t.numbersLabel}</p>
        <h2 id="numbers-title">{t.numbersTitle}</h2>
        <dl>
          {[
            ['8.8', '%', t.estimate, t.diagnosis],
            ['3', t.months, t.wait, t.survey],
            ['64.7', '%', t.anxiety, t.responses],
          ].map(([value, unit, body, note]) => (
            <div key={value}>
              <dt><b>{value}</b>{unit}</dt>
              <dd>{body}<small>{note}</small></dd>
            </div>
          ))}
        </dl>
        <p className={s.sources}>{t.sources}</p>
      </section>
      <div className={s.contact}>
        <p>{children}</p>
        <div>
          <Link href={pathFor(lang, 'about')}>{ui.company[lang]} <span aria-hidden="true">→</span></Link>
          <Link href={pathFor(lang, 'contact')}>{ui.contact[lang]} <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </>
  );
}
