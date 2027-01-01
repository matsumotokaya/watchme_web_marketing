import { Locale, pathFor } from '@/lib/site';
import { home as ja } from '@/lib/home-ja';
import { home as en } from '@/lib/home-en';
import storiesJa from '@/lib/use-cases.json';
import storiesEn from '@/lib/use-cases-en.json';
import { home as hant } from '@/lib/home-zh-Hant';
import { home as hans } from '@/lib/home-zh-Hans';
import { home as ko } from '@/lib/home-ko';
import { stories } from '@/lib/stories';
import Image from 'next/image';
import Link from 'next/link';
import AppDownload from '../components/AppDownload';
import '@/app/lp.css';

const BASELINE_POINTS: [number, number][] = [
  [80, 324], [116, 300], [151, 342], [187, 288], [223, 314], [258, 360], [294, 306], [330, 282], [365, 330], [401, 132],
  [437, 270], [472, 322], [508, 348], [544, 298], [579, 314], [615, 276], [650, 338], [686, 366], [722, 480], [757, 374],
  [793, 324], [829, 293], [864, 310], [900, 283],
];

const WAVE = [40, 70, 110, 60, 150, 220, 130, 90, 180, 260, 320, 240, 160, 100, 200, 280, 340, 260, 180, 120, 220, 300, 200, 140, 90, 170, 240, 150, 100, 60, 120, 80, 50, 30];

export default function Home({ lang }: { lang: Locale }) {
  const t = { ja, en, 'zh-Hant': hant, 'zh-Hans': hans, ko }[lang];
  const copy = { ja: storiesJa, en: storiesEn, ...stories }[lang];
  const { SCENES, ABOUT, STEPS, BEFORE, VALUES, DATA, FAQ } = t;
  return (
    <main>
      <div className="lp">
        {/* Hero: the look of the onboarding (white paper, heavy type, the family on the green hill) */}
        <section className="lp-hero">
          <div className="lp-hero-inner">
            <div className="lp-hero-copy">
              <p className="lp-eyebrow">{t.heroLabel}</p>
              <h1 className="lp-display"><span>{t.headline}</span>{(lang === "en" || lang === "ko") && " "}<span>{t.subhead}</span></h1>
              <p className="lp-body lp-narrow">
                {t.lead}
              </p>
              <AppDownload lang={lang} />
            </div>
            <div className="lp-hero-art" aria-hidden="true">
              <Image src="/images/lp/hero_family.png" alt="" width={960} height={1200} className="lp-hero-photo" priority />
            </div>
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
          </div>
        </section>

        {/* Scenes */}
        <section className="lp-section" id="scenes">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.scenesLabel}</p>
              <h2 className="lp-title">{t.scenesTitle}</h2>
            </div>
            <div className="lp-grid2">
              {SCENES.map((s) => (
                <div className="lp-card" key={s.title}>
                  <h3 className="lp-h3">{s.title}</h3>
                  <p className="lp-body">{s.body}</p>
                </div>
              ))}
            </div>
            <p className="lp-lead lp-quote">{t.scenesQuote}</p>
          </div>
        </section>

        {/* Statement */}
        <section className="lp-section lp-green">
          <div className="lp-container lp-statement">
            <div>
              <h2 className="lp-display">{t.recordHeading}<br />{t.recordSubheading}</h2>
              <p className="lp-bodyb">
                {t.change}<br />
                {t.record}
              </p>
            </div>
            <svg className="lp-wave" viewBox="0 0 544 360" aria-hidden="true">
              {WAVE.map((h, i) => (
                <rect key={i} x={i * 16} y={180 - h / 2} width="10" height={h} rx="5" fill="#FFFFFF" />
              ))}
            </svg>
          </div>
        </section>

        {/* About */}
        <section className="lp-section" id="features">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">{t.featuresLabel}</p>
                <h2 className="lp-title">{t.featuresTitle}</h2>
              </div>
              <p className="lp-lead">{t.featuresLead}<br />{t.featuresSummary}</p>
              <div className="lp-rows">
                {ABOUT.map((r) => (
                  <div className="lp-row" key={r.key}>
                    <h3 className="lp-rowk">{r.key}</h3>
                    <p className="lp-rowv">{r.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lp-phone-wrap">
              <Image src="/images/lp/app_home.png" alt={t.homeAlt} width={1263} height={2640} className="lp-phone" />
            </div>
          </div>
        </section>

        {/* How to */}
        <section className="lp-section lp-tint" id="howto">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.stepsLabel}</p>
              <h2 className="lp-title">{t.stepsTitle}</h2>
            </div>
            <div className="lp-steps">
              {STEPS.map((s) => (
                <div className="lp-step" key={s.n}>
                  <p className="lp-label">{s.n}</p>
                  <h3 className="lp-h3">{s.title}</h3>
                  <p className="lp-body">{s.body}</p>
                  <div className="lp-step-img">
                    <Image src={s.img} alt={s.alt} width={1263} height={1690} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Before recording */}
        <section className="lp-section" id="before">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.beforeLabel}</p>
              <h2 className="lp-title">{t.beforeTitle}</h2>
            </div>
            <div className="lp-grid2">
              {BEFORE.map((s) => (
                <div className="lp-card" key={s.title}>
                  <h3 className="lp-h3">{s.title}</h3>
                  <p className="lp-body">{s.body}</p>
                </div>
              ))}
            </div>
            <p className="lp-lead lp-quote">{t.beforeQuote}</p>
          </div>
        </section>

        {/* What you can see 1: one recording */}
        <section className="lp-section lp-tint">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.timelineLabel}</p>
              <h2 className="lp-title">{t.timelineTitle}</h2>
            </div>
            <div className="lp-media-row">
              <Image src="/images/lp/app_spot.png" alt={t.spotAlt} width={2580} height={1452} className="lp-media" />
              <div className="lp-rows lp-rows-stack">
                <div className="lp-rowc"><p className="lp-label">{t.positive}</p><p className="lp-bodyb">{t.positiveExamples}</p></div>
                <div className="lp-rowc"><p className="lp-label">{t.negative}</p><p className="lp-bodyb">{t.negativeExamples}</p></div>
                <div className="lp-rowc"><p className="lp-label">{t.wave}</p><p className="lp-bodyb">{t.volume}</p></div>
                <div className="lp-rowc"><p className="lp-label">{t.tap}</p><p className="lp-body">{t.playback}</p></div>
              </div>
            </div>
            <p className="lp-note">{t.preview}</p>
          </div>
        </section>

        {/* What you can see 2: one day */}
        <section className="lp-section">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">{t.dayLabel}</p>
                <h2 className="lp-title">{t.dayTitle}</h2>
              </div>
              <div className="lp-rows">
                <div className="lp-row"><h3 className="lp-rowk">{t.summary}</h3><p className="lp-rowv">{t.vibe}</p></div>
                <div className="lp-row"><h3 className="lp-rowk">{t.events}</h3><p className="lp-rowv">{t.counts}</p></div>
                <div className="lp-row"><h3 className="lp-rowk">{t.speakers}</h3><p className="lp-rowv">{t.quotes}</p></div>
              </div>
              <p className="lp-lead lp-quote">{t.score}<br />{t.fatigue}</p>
            </div>
            <div className="lp-panel-wrap">
              <Image src="/images/lp/app_day.png" alt={t.dayAlt} width={1760} height={2024} className="lp-panel-img" />
            </div>
          </div>
        </section>

        {/* What you can see 3: over time */}
        <section className="lp-section lp-tint">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.trendsLabel}</p>
              <h2 className="lp-title">{t.trendsTitle}</h2>
            </div>
            <div className="lp-media-row">
              <Image src="/images/lp/app_report.png" alt={t.reportAlt} width={2580} height={1452} className="lp-media" />
              <div className="lp-rows lp-rows-stack">
                <div className="lp-rowc"><p className="lp-label">{t.compare}</p><p className="lp-body">{t.periods}</p></div>
                <div className="lp-rowc"><p className="lp-label">{t.notes}</p><p className="lp-body">{t.noteExamples}</p></div>
                <div className="lp-rowc"><p className="lp-label">{t.routine}</p><p className="lp-body">{t.routineExample}</p></div>
              </div>
            </div>
            <p className="lp-note">{t.fictional}</p>
          </div>
        </section>

        {/* What you can see 4: sharing */}
        <section className="lp-section">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">{t.sharingLabel}</p>
                <h2 className="lp-title">{t.sharingTitle}<br />{t.sharingSubtitle}</h2>
              </div>
              <div className="lp-rows">
                <div className="lp-row"><h3 className="lp-rowk">{t.show}</h3><p className="lp-rowv">{t.appointment}</p></div>
                <div className="lp-row"><h3 className="lp-rowk">{t.print}</h3><p className="lp-rowv">{t.pdf}</p></div>
                <div className="lp-row"><h3 className="lp-rowk">{t.share}</h3><p className="lp-rowv">{t.invite}</p></div>
              </div>
              <p className="lp-lead lp-quote">{t.discussion}</p>
            </div>
            <div className="lp-sheet-wrap">
              <Image src="/images/lp/report_print.png" alt={t.printAlt} width={1780} height={1834} className="lp-sheet" />
            </div>
          </div>
          <div className="lp-container"><p className="lp-note">{t.reportDisclaimer}</p></div>
        </section>

        {/* Baseline */}
        <section className="lp-section lp-tint">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.baselineLabel}</p>
              <h2 className="lp-title">{t.baselineTitle}</h2>
            </div>
            <div className="lp-media-row">
              <div className="lp-chart">
                <svg viewBox="0 0 980 600" role="img" aria-label={t.chartAlt}>
                  <rect x="60" y="228" width="860" height="168" rx="16" fill="#DDF0E4" />
                  <line x1="60" y1="528" x2="920" y2="528" stroke="#171914" strokeWidth="2" />
                  <polyline points={BASELINE_POINTS.map((p) => p.join(',')).join(' ')} fill="none" stroke="#171914" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                  {BASELINE_POINTS.map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r={i === 9 || i === 18 ? 12 : 6} fill={i === 9 || i === 18 ? '#00AA64' : '#FFFFFF'} stroke="#171914" strokeWidth="3" />
                  ))}
                  <text x="60" y="64" className="lp-chart-t">{t.laughs}</text>
                  <text x="920" y="214" textAnchor="end" className="lp-chart-t lp-chart-g">{t.usual}</text>
                  <text x="428" y="142" className="lp-chart-t">{t.more}</text>
                  <text x="700" y="490" textAnchor="end" className="lp-chart-t">{t.less}</text>
                  <text x="60" y="572" className="lp-chart-s">{t.first}</text>
                  <text x="920" y="572" textAnchor="end" className="lp-chart-s">{t.last}</text>
                </svg>
              </div>
              <div className="lp-baseline-text">
                <p className="lp-lead">{t.comparison}</p>
                <p className="lp-body">{t.temperature}</p>
                <p className="lp-body">{t.reflection}</p>
                <p className="lp-note">{t.weeks}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="lp-section">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">{t.valuesLabel}</p>
                <h2 className="lp-title">{t.valuesTitle}</h2>
              </div>
              <div className="lp-rows">
                {VALUES.map((r) => (
                  <div className="lp-row" key={r.key}>
                    <h3 className="lp-rowk lp-rowk-wide">{r.key}</h3>
                    <p className="lp-rowv">{r.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lp-phone-wrap">
              <Image src="/images/lp/app_question.png" alt={t.questionAlt} width={1263} height={2640} className="lp-phone" />
            </div>
          </div>
        </section>

        {/* Data */}
        <section className="lp-section lp-tint" id="privacy">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.privacyLabel}</p>
              <h2 className="lp-title">{t.privacyTitle}</h2>
            </div>
            <div className="lp-rows">
              {DATA.map((r) => (
                <div className="lp-row" key={r.key}>
                  <h3 className="lp-rowk lp-rowk-wide">{r.key}</h3>
                  <p className="lp-rowv">{r.body}</p>
                </div>
              ))}
            </div>
            <p className="lp-note">{t.read}<Link href={pathFor(lang, 'privacy')}>{t.policy}</Link>{t.details}</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="lp-section" id="faq">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.faqLabel}</p>
              <h2 className="lp-title">{t.faqTitle}</h2>
            </div>
            <div className="lp-faq">
              {FAQ.map((f) => (
                <div className="lp-rowc" key={f.q}>
                  <p className="lp-bodyb">{f.q}</p>
                  <p className="lp-body">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Devices */}
        <section className="lp-section lp-tint" id="devices">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.devicesLabel}</p>
              <h2 className="lp-title">{t.devicesTitle}</h2>
            </div>
            <div className="lp-devices">
              <div className="lp-device">
                <div className="lp-device-visual lp-device-app">
                  <Image src="/images/lp/app_home.png" alt={t.deviceHomeAlt} width={1263} height={2640} className="lp-device-phone" />
                  <Image src="/images/lp/app_record.png" alt={t.deviceRecordAlt} width={1263} height={1690} className="lp-device-phone" />
                </div>
                <h3 className="lp-h3">{t.app}</h3>
                <div className="lp-pills">
                  <span className="lp-pill-o">iPhone</span>
                </div>
                <p className="lp-body">{t.appInfo}</p>
              </div>
              <div className="lp-device">
                <div className="lp-device-visual">
                  <Image src="/images/lp/observer.png" alt={t.observerAlt} width={1026} height={405} className="lp-device-photo" />
                  <span className="lp-pill lp-coming">Coming Soon</span>
                </div>
                <h3 className="lp-h3">{t.observer}</h3>
                <div className="lp-pills"><span className="lp-pill-o">{t.device}</span></div>
                <p className="lp-body">{t.recorder}</p>
              </div>
            </div>
            <p className="lp-note">{t.development}</p>
          </div>
        </section>

        {/* Pricing: free only for now; the paid plan is not announced with a price (docs/release.md) */}
        <section className="lp-section" id="pricing">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.pricingLabel}</p>
              <h2 className="lp-title">{t.pricingTitle}</h2>
            </div>
            <div className="lp-plans lp-plans-one">
              <div className="lp-plan">
                <p className="lp-label">{t.free}</p>
                <p className="lp-price"><span className="lp-num">0</span><span className="lp-unit">{t.currency}</span></p>
                <div className="lp-plan-rule" />
                <h3 className="lp-h3">{t.allowance}</h3>
                <p className="lp-body">{t.amount}</p>
              </div>
              <div className="lp-plan-note">
                <h3 className="lp-h3">{t.ongoing}</h3>
                <p className="lp-body">{t.subscription}</p>
                <p className="lp-note">{t.allowanceNote}</p>
              </div>
            </div>
            <div className="lp-rows">
              <div className="lp-row">
                <h3 className="lp-rowk lp-rowk-xl">{t.included}</h3>
                <p className="lp-rowv">{t.features}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Start */}
        <section className="lp-section lp-start" id="start">
          <div className="lp-container lp-start-inner">
            <div className="lp-start-main">
              <div className="lp-head">
                <p className="lp-eyebrow">{t.startLabel}</p>
                <h2 className="lp-title">{t.startTitle}<br />{t.startSubtitle}</h2>
              </div>
              <div className="lp-rows">
                <div className="lp-row"><p className="lp-rown">1</p><p className="lp-rowv">{t.download}</p></div>
                <div className="lp-row"><p className="lp-rown">2</p><p className="lp-rowv">{t.sample}</p></div>
                <div className="lp-row"><p className="lp-rown">3</p><p className="lp-rowv">{t.firstRecording}</p></div>
              </div>
              <div className="lp-cta">
                <AppDownload lang={lang} qr={false} />
                <Link href={pathFor(lang, 'contact')} className="lp-btn-o">{t.contact}</Link>
              </div>
            </div>
            <div className="lp-start-photo">
              <Image src="/images/lp/photo_laugh.png" alt={t.familyAlt} width={1536} height={1024} />
            </div>
          </div>
        </section>

        {/* Business */}
        <section className="lp-section lp-night" id="business">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">{t.businessLabel}</p>
                <h2 className="lp-title">{t.businessTitle}<br />{t.businessSubtitle}</h2>
              </div>
              <p className="lp-body">{t.businessIntro}</p>
              <div className="lp-rows">
                <div className="lp-row"><h3 className="lp-rowk">{t.access}</h3><p className="lp-rowv">{t.shared}</p></div>
                <div className="lp-row"><h3 className="lp-rowk">{t.meetings}</h3><p className="lp-rowv">{t.support}</p></div>
              </div>
              <div className="lp-cta">
                <Link href={pathFor(lang, 'contact')} className="lp-btn">{t.talk}</Link>
              </div>
              <p className="lp-note">{t.businessNote}</p>
            </div>
            <div className="lp-business-img">
              <Image src="/images/lp/report_print.png" alt={t.businessAlt} width={1780} height={1834} />
            </div>
          </div>
        </section>

        {/* Numbers */}
        <section className="lp-section lp-tint" id="numbers">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">{t.numbersLabel}</p>
              <h2 className="lp-title">{t.numbersTitle}</h2>
            </div>
            <div className="lp-numbers">
              <div className="lp-number">
                <p className="lp-price"><span className="lp-num">8.8</span><span className="lp-unit">%</span></p>
                <p className="lp-body">{t.estimate}</p>
                <p className="lp-note">{t.diagnosis}</p>
              </div>
              <div className="lp-number">
                <p className="lp-price"><span className="lp-num">3</span><span className="lp-unit">{t.months}</span></p>
                <p className="lp-body">{t.wait}</p>
                <p className="lp-note">{t.survey}</p>
              </div>
              <div className="lp-number">
                <p className="lp-price"><span className="lp-num">64.7</span><span className="lp-unit">%</span></p>
                <p className="lp-body">{t.anxiety}</p>
                <p className="lp-note">{t.responses}</p>
              </div>
            </div>
            <p className="lp-note">
              {t.sources}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
