import Image from 'next/image';
import { APP_STORE_URL } from '../lib/app';

export function AppStoreBadge() {
  return (
    <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="app-dl-badge">
      <Image src="/images/app-store-badge.svg" alt="App Store からダウンロード" width={147} height={54} />
    </a>
  );
}

export default function AppDownload({ tone = 'light', qr = true }: {
  tone?: 'light' | 'dark';
  qr?: boolean;
}) {
  return (
    <div className={`app-dl app-dl-${tone}`}>
      <div className="app-dl-main">
        <AppStoreBadge />
        <p className="app-dl-note">iPhone 版を配信中です。Android 版は準備中です。</p>
      </div>
      {qr && (
        <div className="app-dl-qr">
          <Image src="/images/app-store-qr.svg" alt="WatchMe の App Store ページを開く QR コード" width={112} height={112} />
        </div>
      )}
    </div>
  );
}
