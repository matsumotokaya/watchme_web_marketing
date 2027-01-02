import Link from 'next/link';
import AppDownload from './AppDownload';
import { pricing } from '@/lib/pricing';
import { type Locale, meta, pathFor } from '@/lib/site';
import { ui } from '@/lib/ui';
import '@/app/lp.css';

export function pricingMetadata(lang: Locale) {
  const t = pricing[lang];
  return meta(lang, 'pricing', ui.pricing[lang] + ' | WatchMe', [t.pricingTitle, t.allowance, t.features].join(lang === 'en' || lang === 'ko' ? '. ' : '。').replace(/([.。])\1/g, '$1'));
}

// Only what is offered today. Do not announce paid plans here before they are public (platform/docs/release.md).
export default function Pricing({ lang }: { lang: Locale }) {
  const t = pricing[lang];
  return (
    <main className="lp lp-page">
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-head">
            <p className="lp-eyebrow">{t.pricingLabel}</p>
            <h1 className="lp-title">{t.pricingTitle}</h1>
          </div>
          <div className="lp-plans">
            <div className="lp-plan">
              <p className="lp-label">{t.free}</p>
              <p className="lp-price"><span className="lp-num">0</span><span className="lp-unit">{t.currency}</span></p>
              <div className="lp-plan-rule" />
              <h2 className="lp-h3">{t.allowance}</h2>
              <p className="lp-body">{t.amount}</p>
            </div>
            <div className="lp-plan-note">
              <h2 className="lp-h3">{t.included}</h2>
              <p className="lp-body">{t.features}</p>
              <div className="lp-plan-rule" />
              <h2 className="lp-h3">{t.allowanceTitle}</h2>
              <p className="lp-body">{t.allowanceNote}</p>
            </div>
          </div>
          <div className="lp-page-cta">
            <AppDownload placement="start" lang={lang} />
            <div className="lp-start-links">
              <Link href={pathFor(lang, 'faq')}>{ui.faq[lang]} <span aria-hidden="true">→</span></Link>
              <Link href={pathFor(lang, 'contact')}>{ui.contact[lang]} <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
