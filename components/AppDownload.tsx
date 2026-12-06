import Image from 'next/image';
import Link from 'next/link';
import { APP_STORE_URL } from '../lib/app';

// The way to the app, shown on the top page, in the phone menu and in the footer.
// Until the App Store listing is public (lib/app.ts) it says so; Apple's badge is only used once the
// app can actually be downloaded. The QR code is for people reading on a computer.
export default function AppDownload({ tone = 'light', qr = true, onNotify }: {
  tone?: 'light' | 'dark';
  qr?: boolean;
  onNotify?: () => void;
}) {
  const live = APP_STORE_URL !== '';
  return (
    <div className={`app-dl app-dl-${tone}`}>
      <div className="app-dl-main">
        {live ? (
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="app-dl-badge">
            <Image src="/images/app-store-badge.svg" alt="App Store からダウンロード" width={160} height={54} />
          </a>
        ) : (
          <span className="app-dl-soon" aria-disabled="true">App Store で近日公開</span>
        )}
        <p className="app-dl-note">
          iPhone 用のアプリです。Android 版は準備中です。しばらくお待ちください。
        </p>
        {!live && (
          onNotify
            ? <button type="button" className="app-dl-link" onClick={onNotify}>公開のお知らせを受け取る</button>
            : <Link href="/#start" className="app-dl-link">公開のお知らせを受け取る</Link>
        )}
      </div>
      {qr && (
        <div className="app-dl-qr" aria-hidden={!live}>
          {live
            ? <Image src="/images/app-store-qr.svg" alt="App Store の QR コード" width={112} height={112} />
            : <span>QR コード<br />準備中</span>}
        </div>
      )}
    </div>
  );
}
