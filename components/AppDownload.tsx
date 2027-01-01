'use client';

import { trackStoreClick } from './analytics';
import { ui } from '@/lib/ui';
import { Locale } from '@/lib/site';
import Image from 'next/image';
import { APP_STORE_URL } from '../lib/app';

export default function AppDownload({ lang, placement, qr = true }: {
  lang: Locale;
  placement: Parameters<typeof trackStoreClick>[0];
  qr?: boolean;
}) {
  return (
    <div className="app-dl">
      <div className="app-dl-buttons">
        <a href={APP_STORE_URL} onClick={() => trackStoreClick(placement)} target="_blank" rel="noopener noreferrer" className="app-dl-badge">
          <Image src={lang !== 'ja' ? '/images/app-store-badge-en.svg' : '/images/app-store-badge.svg'} alt={ui.badge[lang]} width={147} height={lang !== 'ja' ? 49 : 54} />
        </a>
        <button type="button" className="app-dl-android" disabled>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.6 9.48 19.44 6.3a.63.63 0 1 0-1.09-.63l-1.86 3.22a11.9 11.9 0 0 0-8.98 0L5.65 5.67a.63.63 0 1 0-1.09.63L6.4 9.48A11.14 11.14 0 0 0 .5 19h23a11.14 11.14 0 0 0-5.9-9.52Z" />
            <g fill="var(--android-bg)"><circle cx="6.8" cy="14.6" r="1.1" /><circle cx="17.2" cy="14.6" r="1.1" /></g>
          </svg>
          <span>{ui.android[lang]}<small>{ui.soon[lang]}</small></span>
        </button>
      </div>
      {lang !== 'ja' && <p className="availability">{ui.availability[lang]}</p>}
      {qr && (
        <aside className="app-dl-qr">
          <Image src="/images/app-store-qr.svg" alt={ui.qr[lang]} width={96} height={96} />
          <p>{lang !== 'ja' ? ui.scan[lang] : <>iPhone のカメラで<br />QRコードを読み取ると、<br />App Store が開きます。</>}</p>
        </aside>
      )}
    </div>
  );
}
