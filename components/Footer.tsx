import { CookieNotice } from './Preferences';
import { Locale, pathFor } from '@/lib/site';
import Link from 'next/link';
import AppDownload from './AppDownload';
import Image from 'next/image';

export default function Footer({ lang }: { lang: Locale }) {
  const en = lang === 'en';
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
            <p>{en ? 'Everyday conversations at a glance.' : 'いつもの会話を、ひと目で振り返る。'}</p>
            <div className="footer-download">
              <AppDownload lang={lang} qr={false} />
            </div>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h4>{en ? 'Product' : '製品'}</h4>
              <Link href={pathFor(lang, '#features')}>{en ? 'How it works' : 'WatchMe とは'}</Link>
              <Link href={pathFor(lang, 'guide')}>{en ? 'Guide' : '使い方'}</Link>
              <Link href={pathFor(lang, '#privacy')}>{en ? 'Your recordings' : '録音データの扱い'}</Link>
              <Link href={pathFor(lang, '#faq')}>{en ? 'FAQ' : 'よくある質問'}</Link>
              <Link href={pathFor(lang, '#pricing')}>{en ? 'Pricing' : '料金'}</Link>
              <Link href={pathFor(lang, '#business')}>{en ? 'For professionals' : '事業者の方へ'}</Link>
            </div>
            <div className="link-group">
              <h4>{en ? 'About us' : '企業'}</h4>
              <Link href={pathFor(lang, 'company')}>{en ? 'Our approach' : '私たちの考え'}</Link>
              <Link href={pathFor(lang, 'about')}>{en ? 'Company' : '会社概要'}</Link>
              <Link href={pathFor(lang, 'privacy')}>{en ? 'Privacy Policy' : 'プライバシーポリシー'}</Link>
              <Link href={pathFor(lang, 'terms')}>{en ? 'Terms of Use' : '利用規約'}</Link>
              <Link href={pathFor(lang, 'contact')}>{en ? 'Contact' : 'お問い合わせ'}</Link>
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
