import JsonLd from './JsonLd';
import HomeMotion from './HomeMotion';
import { ui } from '@/lib/ui';
import { Locale, origin, pathFor } from '@/lib/site';
import { home as ja } from '@/lib/home-ja';
import { home as en } from '@/lib/home-en';
import { CaseGrid } from './CaseGrid';
import CaseCarousel from './CaseCarousel';
import articles from '@/lib/case-articles.json';
import storiesEn from '@/lib/use-cases-en.json';
import { home as hant } from '@/lib/home-zh-Hant';
import { home as hans } from '@/lib/home-zh-Hans';
import { home as ko } from '@/lib/home-ko';
import { stories } from '@/lib/stories';
import Image from 'next/image';
import Link from 'next/link';
import AppDownload from '../components/AppDownload';
import '@/app/lp.css';

export default function Home({ lang }: { lang: Locale }) {
  const t = { ja, en, 'zh-Hant': hant, 'zh-Hans': hans, ko }[lang];
  const copy = lang === "ja" ? null : { en: storiesEn, ...stories }[lang];
  return (
    <main>
      <JsonLd data={{ '@graph': [
        { '@type': 'Organization', '@id': origin + '/#team', name: 'WatchMe', url: origin,
          logo: origin + '/images/favicon-128x128.png' },
        { '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/', name: 'WatchMe',
          publisher: { '@id': origin + '/#team' } },
        { '@type': 'SoftwareApplication', '@id': origin + '/#app', name: 'WatchMe',
          url: origin + pathFor(lang, ''), operatingSystem: 'iOS', description: t.lead,
          downloadUrl: 'https://apps.apple.com/jp/app/id6753218425',
          publisher: { '@id': origin + '/#team' } },
      ] }} />
      <div className="lp">
        <HomeMotion lang={lang} />
        {/* Hero: the look of the onboarding (white paper, heavy type, the family on the green hill) */}
        <section className="lp-hero">
          <div className="lp-hero-inner">
            <div className="lp-hero-copy">
              <p className="lp-eyebrow">{t.heroLabel}</p>
              <h1 className="lp-display"><span>{t.headline}</span>{(lang === "en" || lang === "ko") && " "}<span>{t.subhead}</span></h1>
              <p className="lp-body lp-narrow">
                {t.lead}
              </p>
              <AppDownload placement="hero" lang={lang} />
            </div>
            <div className="lp-hero-art" aria-hidden="true">
              <Image src="/images/lp/hero_family.webp" alt="" width={960} height={1200} className="lp-hero-photo" priority />
            </div>
          </div>
          <a className="lp-scroll" href="#features" aria-label={ui.overview[lang]}>
            <span aria-hidden="true">Scroll</span>
            <svg width="20" height="46" viewBox="0 0 20 46" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M10 1v42l-7-8" />
            </svg>
          </a>
        </section>

        <section className="lp-section" id="features">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">{t.featuresLabel}</p>
                <h2 className="lp-title">{t.featuresTitle}</h2>
              </div>
              <p className="lp-lead">{t.featuresLead}</p>
              <div className="lp-rows">
                {t.ABOUT.map(r => (
                  <div className="lp-row" key={r.title}>
                    <h3 className="lp-rowk">{r.title}</h3>
                    <p className="lp-rowv">{r.body}</p>
                  </div>
                ))}
              </div>
              <p className="lp-note" id="devices">{t.compatibility}</p>
            </div>
            <figure className="lp-phone-wrap">
              <Image src="/images/lp/demo_home.webp" alt={t.homeAlt} width={880} height={1912} className="lp-phone" />
              <figcaption className="lp-note">{t.screenNote}</figcaption>
            </figure>
          </div>
        </section>

        <section className="lp-section lp-tint" id="use-cases">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.storiesLabel}</p>
              <h2 className="lp-title"><span>{t.quoteA}</span><span>{t.quoteB}</span></h2>
              <p className="lp-body">
                {t.others}<br />
                {t.self}<br />
                {t.memory}
              </p>
            </div>
            {copy ? <>
              <div className="lp-grid2">
                {copy.cases.map(c => (
                  <Link key={c.id} href={pathFor(lang, 'use-cases#' + c.id)} className="lp-card">
                    <Image src={`/images/stories/${c.id}.svg`} alt="" width={84} height={84} />
                    <p className="lp-body">{c.speaker}</p>
                    <h3 className="lp-h3">{c.title}</h3>
                    <p className="lp-bodyb">{t.readStory}</p>
                  </Link>
                ))}
              </div>
              <Link className="lp-bodyb" href={pathFor(lang, 'use-cases')}>{t.readBoth}</Link>
            </> : <>
              <CaseCarousel><CaseGrid items={articles} /></CaseCarousel>
              <Link className="lp-all-cases" href="/use-cases">活用事例をすべて見る →</Link>
            </>}
          </div>
        </section>

        {/* What you can see: one recording, then day by day, then the printed reports */}
        <section className="lp-section" id="insights">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.insightsLabel}</p>
              <h2 className="lp-title">{t.insightsTitle}</h2>
            </div>
            <div className="lp-views">
              <article className="lp-view">
                <div className="lp-view-text">
                  <p className="lp-label">{t.onceLabel}</p>
                  <h3 className="lp-h3">{t.onceTitle}</h3>
                  <p className="lp-body">{t.onceBody}</p>
                </div>
                <Image src="/images/lp/demo_recording.webp" alt={t.onceAlt} width={1240} height={1572} className="lp-screen" />
              </article>
              <article className="lp-view">
                <div className="lp-view-text">
                  <p className="lp-label">{t.daysLabel}</p>
                  <h3 className="lp-h3">{t.daysTitle}</h3>
                  <p className="lp-body">{t.daysBody}</p>
                  <p className="lp-note">{t.daysNote}</p>
                </div>
                <Image src="/images/lp/demo_trend.webp" alt={t.daysAlt} width={1240} height={2000} className="lp-screen" />
              </article>
            </div>
            <p className="lp-note">{t.screenNote}</p>
          </div>
        </section>

        <section className="lp-section lp-green" id="reports">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">{t.reportsLabel}</p>
                <h2 className="lp-display">{t.reportsA}<br />{t.reportsB}</h2>
              </div>
              <p className="lp-lead">{t.reportsLead}</p>
              <p className="lp-note">{t.reportsNote}</p>
            </div>
            <div className="lp-papers">
              {[
                { name: 'monthly', title: t.monthly, body: t.monthlyBody, alt: t.monthlyAlt },
                { name: 'recording', title: t.recording, body: t.recordingBody, alt: t.recordingAlt },
              ].map(r => {
                const src = `/images/lp/sample_${r.name}.webp`;
                return (
                  <figure key={r.name}>
                    <a href={src} target="_blank" rel="noopener">
                      <Image src={src} alt={r.alt} width={1588} height={2246} />
                      <span>{t.enlarge} ↗</span>
                    </a>
                    <figcaption><h3 className="lp-h3">{r.title}</h3><p>{r.body}</p></figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        {/* How to, consent, limits and privacy in one place */}
        <section className="lp-section" id="howto">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.stepsLabel}</p>
              <h2 className="lp-title">{t.stepsTitle}</h2>
            </div>
            <ol className="lp-steps">
              {t.STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="lp-step-n" aria-hidden="true">{i + 1}</span>
                  <h3 className="lp-h3">{s.title}</h3>
                  <p className="lp-body">{s.body}</p>
                </li>
              ))}
            </ol>
            <div className="lp-care">
              <h3 className="lp-h3">{t.careTitle}</h3>
              <div className="lp-rows">
                <div className="lp-row" id="before">
                  <h4 className="lp-rowk">{t.beforeTitle}</h4>
                  <p className="lp-rowv">{t.beforeBody}</p>
                </div>
                <div className="lp-row">
                  <h4 className="lp-rowk">{t.limitsTitle}</h4>
                  <p className="lp-rowv">{t.limitsBody}</p>
                </div>
                <div className="lp-row" id="privacy">
                  <h4 className="lp-rowk">{t.privacyTitle}</h4>
                  <p className="lp-rowv">{t.privacyBody} <Link href={pathFor(lang, 'privacy')}>{t.policy}</Link></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="lp-section lp-tint lp-start" id="start">
          <div className="lp-container lp-start-inner">
            <div className="lp-start-main">
              <div className="lp-head">
                <p className="lp-eyebrow">{t.startLabel}</p>
                <h2 className="lp-title">{t.startTitle}</h2>
                <p className="lp-lead">{t.startLead}</p>
              </div>
              <ol className="lp-start-steps">
                <li>{t.download}</li>
                <li>{t.sample}</li>
                <li>{t.firstRecording}</li>
              </ol>
              <AppDownload placement="start" lang={lang} />
              <div className="lp-start-links">
                {/* Keeps old #pricing links useful without JavaScript; HomeMotion forwards them. */}
                <Link id="pricing" href={pathFor(lang, 'pricing')}>{t.seePricing} <span aria-hidden="true">→</span></Link>
                <Link href={pathFor(lang, 'contact')}>{t.contact} <span aria-hidden="true">→</span></Link>
              </div>
            </div>
            <div className="lp-start-photo">
              <Image src="/images/lp/photo_laugh.webp" alt={t.familyAlt} width={1536} height={1024} />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
