import { CookieNotice } from './Preferences';
import { ui } from '@/lib/ui';
import { Locale, pathFor } from '@/lib/site';
import Link from 'next/link';
import AppDownload from './AppDownload';
import Image from 'next/image';
import BackToTop from './BackToTop';

export default function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-content">
          <div className="footer-brand">
            <Link href={pathFor(lang, '')}>
              <Image src="/images/logo_watchme_001.svg" alt="WatchMe" className="footer-logo-image" width={150} height={50} />
            </Link>
            <p>{ui.slogan[lang]}</p>
            <AppDownload placement="footer" lang={lang} qr={false} />
          </div>
          <div className="footer-links">
            <div>
              <h2>{ui.product[lang]}</h2>
              <Link href={pathFor(lang, '#features')}>{ui.overview[lang]}</Link>
              <Link href={pathFor(lang, 'use-cases')}>{ui.cases[lang]}</Link>
              <Link href={pathFor(lang, '#pricing')}>{ui.pricing[lang]}</Link>
              <Link href={pathFor(lang, 'business')}>{ui.business[lang]}</Link>
            </div>
            <div>
              <h2>{ui.supportLinks[lang]}</h2>
              <Link href={pathFor(lang, 'guide')}>{ui.guide[lang]}</Link>
              <Link href={pathFor(lang, 'resources')}>{ui.resources[lang]}</Link>
              <Link href={pathFor(lang, 'faq')}>{ui.faq[lang]}</Link>
              <Link href={pathFor(lang, '#privacy')}>{ui.recordings[lang]}</Link>
            </div>
            <div>
              <h2>{ui.about[lang]}</h2>
              <Link href={pathFor(lang, 'company')}>{ui.approach[lang]}</Link>
              <Link href={pathFor(lang, 'about')}>{ui.company[lang]}</Link>
              <Link href={pathFor(lang, 'contact')}>{ui.contact[lang]}</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© WatchMe Team</span>
          <Link href={pathFor(lang, 'privacy')}>{ui.privacy[lang]}</Link>
          <Link href={pathFor(lang, 'terms')}>{ui.terms[lang]}</Link>
          <CookieNotice lang={lang} />
        </div>
      </div>
      <BackToTop label={ui.backTop[lang]} />
    </footer>
  );
}
