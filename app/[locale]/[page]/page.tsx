import Faq, { faqMetadata } from '@/components/Faq';
import Pricing, { pricingMetadata } from '@/components/Pricing';
import Reference from '@/components/Reference';
import Business, { businessMetadata } from '@/components/Business';
import Resources, { resourceMetadata } from '@/components/Resources';
import Developer from '@/components/Developer';
import ContactForm from '@/components/ContactForm';
import Stories from '@/components/Stories';
import { content, getRoute, providers } from '@/lib/content';
import { ui } from '@/lib/ui';
import { stories } from '@/lib/stories';
import { meta, pages, pathFor } from '@/lib/site';

type Props = { params: Promise<{ locale: string; page: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => pages.filter(Boolean).map(page => ({ page }));

export async function generateMetadata({ params }: Props) {
  const { locale, page } = getRoute(await params);
  if (page === 'faq') return faqMetadata(locale);
  if (page === 'pricing') return pricingMetadata(locale);
  if (page === 'business') return businessMetadata(locale);
  if (page === 'resources') return resourceMetadata(locale);
  const t = content[locale];
  const labels = {
    company: [ui.approach[locale], t.company.body[0]],
    about: [ui.company[locale], t.about.body[0]],
    guide: [t.guide.title, t.guide.intro],
    contact: [ui.contact[locale], t.guide.help],
    'use-cases': [stories[locale].title, stories[locale].intro],
    terms: [ui.terms[locale], t.terms.intro],
    privacy: [ui.privacy[locale], t.privacy.intro],
  };
  const [title, description] = labels[page];
  return meta(locale, page, title + ' | WatchMe', description);
}

const email = <a href="mailto:support@hey-watch.me">support@hey-watch.me</a>;

export default async function LocalizedPage({ params }: Props) {
  const { locale: lang, page } = getRoute(await params);
  const t = content[lang];
  if (page === 'faq') return <Faq lang={lang} />;
  if (page === 'pricing') return <Pricing lang={lang} />;
  if (page === 'business') return <Business lang={lang} />;
  if (page === 'resources') return <Resources lang={lang} />;
  if (page === 'use-cases') return <Stories lang={lang} />;
  if (page === 'about' || page === 'company') {
    return (
      <main className="vision-page">
        <section className="vision-section">
          <div className="vision-container">
            {page === 'about' && <p className="vision-lead">{t.vision}</p>}
            <h1 className="vision-title">{t[page].title}</h1>
            <div className="vision-text">
              {t[page].body.map(p => <p key={p}>{p}</p>)}
              {page === 'about' && <Developer lang={lang} />}
              {page === 'about' && <p>{t.team} · WatchMe Team<br />{t.email} · {email}</p>}
            </div>
            {page === 'company' && <Reference lang={lang}>{t.team} · WatchMe Team<br />{t.email} · {email}</Reference>}
          </div>
        </section>
      </main>
    );
  }
  const guide = t.guide;
  const legal = page === 'terms' || page === 'privacy' ? t[page] : null;
  return (
    <main className="policy-page">
      <div className="policy-container">
        <div className="policy-header">
          <h1>{ui[page][lang]}</h1>
          {page !== 'contact' && <p className="policy-date">{t[page].date}</p>}
        </div>
        {page === 'contact' && <>
          <p className="policy-intro">{t.contact} {email}</p>
          <ContactForm lang={lang} />
        </>}
        {page === 'guide' && <>
          <p className="policy-intro">{guide.intro}</p>
          <p className="policy-intro"><a href={pathFor(lang, 'use-cases')}>{guide.stories}</a></p>
          {guide.sections.map(section => (
            <div key={section.heading} className="policy-section">
              <h2>{section.heading}</h2>
              <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
          <div className="policy-section">
            <p>{guide.more} · <a href={pathFor(lang, 'privacy')}>{ui.privacy[lang]}</a> / <a href={pathFor(lang, 'terms')}>{ui.terms[lang]}</a></p>
            <h2>{guide.contact}</h2>
            <p>{guide.help} <a href={pathFor(lang, 'contact')}>{ui.contact[lang]}</a> / {email}</p>
          </div>
        </>}
        {legal && <>
          <p className="policy-intro"><a href={pathFor('ja', page)} hrefLang="ja">{t.original}</a></p>
          <p className="policy-intro">{legal.intro}</p>
          {legal.sections.map(section => (
            <div key={section.heading} className="policy-section">
              <h2 id={page === 'privacy' && section.heading.startsWith('6.') ? 'cookies' : undefined}>{section.heading}</h2>
              {section.paragraphs.map((p: { text: string; vendor?: string }) => (
                <p key={p.text}>
                  {p.vendor && <><a href={providers[p.vendor]}>{p.vendor}</a> · </>}{p.text}
                </p>
              ))}
            </div>
          ))}
          <p>WatchMe Team · {email}</p>
        </>}
      </div>
    </main>
  );
}
