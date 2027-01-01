import { Locale } from '@/lib/site';
import Image from 'next/image';
import { APP_STORE_URL } from '../lib/app';

export default function AppDownload({ lang, qr = true }: { lang: Locale; qr?: boolean }) {
  const en = lang === 'en';
  return (
    <div className="app-dl">
      <div className="app-dl-buttons">
        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="app-dl-badge">
          <Image src={en ? '/images/app-store-badge-en.svg' : '/images/app-store-badge.svg'} alt={en ? 'Download on the App Store in Japan' : 'App Store からダウンロード'} width={147} height={en ? 49 : 54} />
        </a>
        <button type="button" className="app-dl-android" disabled>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.6 9.48 19.44 6.3a.63.63 0 1 0-1.09-.63l-1.86 3.22a11.9 11.9 0 0 0-8.98 0L5.65 5.67a.63.63 0 1 0-1.09.63L6.4 9.48A11.14 11.14 0 0 0 .5 19h23a11.14 11.14 0 0 0-5.9-9.52Z" />
            <g fill="var(--android-bg)"><circle cx="6.8" cy="14.6" r="1.1" /><circle cx="17.2" cy="14.6" r="1.1" /></g>
          </svg>
          <span>{en ? 'Android' : 'Android 版'}<small>{en ? 'In development' : '準備中'}</small></span>
        </button>
      </div>
      {en && <p className="availability">The app is in Japanese only. The link opens Japan’s App Store. Check availability in your region.</p>}
      {qr && (
        <aside className="app-dl-qr">
          <Image src="/images/app-store-qr.svg" alt={en ? 'QR code for WatchMe on the Japanese App Store' : 'WatchMe の App Store ページを開く QR コード'} width={96} height={96} />
          <p>{en ? 'Scan with your iPhone to open the App Store.' : <>iPhone のカメラで<br />QRコードを読み取ると、<br />App Store が開きます。</>}</p>
        </aside>
      )}
    </div>
  );
}
