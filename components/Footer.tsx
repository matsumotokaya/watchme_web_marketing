import { CookieNotice } from './Preferences';
import { ui } from '@/lib/ui';
import { Locale, pathFor } from '@/lib/site';
import Link from 'next/link';
import AppDownload from './AppDownload';
import Image from 'next/image';

export default function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <Image
                src="/images/logo_watchme_001.svg"
                alt="WatchMe Logo"
                className="footer-logo-image"
                width={150}
                height={50}
              />
            </div>
            <p>{ui.slogan[lang]}</p>
            <div className="footer-download">
              <AppDownload lang={lang} qr={false} />
            </div>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h4>{ui.product[lang]}</h4>
              <Link href={pathFor(lang, '#features')}>{ui.works[lang]}</Link>
              <Link href={pathFor(lang, 'guide')}>{ui.guide[lang]}</Link>
              <Link href={pathFor(lang, '#privacy')}>{ui.recordings[lang]}</Link>
              <Link href={pathFor(lang, 'resources')}>{ui.resources[lang]}</Link>
              <Link href={pathFor(lang, '#faq')}>{ui.faq[lang]}</Link>
              <Link href={pathFor(lang, '#pricing')}>{ui.pricing[lang]}</Link>
              <Link href={pathFor(lang, '#business')}>{ui.business[lang]}</Link>
            </div>
            <div className="link-group">
              <h4>{ui.about[lang]}</h4>
              <Link href={pathFor(lang, 'company')}>{ui.approach[lang]}</Link>
              <Link href={pathFor(lang, 'about')}>{ui.company[lang]}</Link>
              <Link href={pathFor(lang, 'privacy')}>{ui.privacy[lang]}</Link>
              <Link href={pathFor(lang, 'terms')}>{ui.terms[lang]}</Link>
              <Link href={pathFor(lang, 'contact')}>{ui.contact[lang]}</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>WatchMe</p>
          <CookieNotice lang={lang} />
        </div>
      </div>
    </footer>
  );
}
