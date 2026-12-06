import Link from 'next/link';
import AppDownload from './AppDownload';
import Image from 'next/image';

export default function Footer() {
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
            <p>いつもの会話から、こころの変化が見える。</p>
            <div className="footer-download">
              <AppDownload tone="dark" qr={false} />
            </div>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h4>製品</h4>
              <Link href="/#features">WatchMe とは</Link>
              <Link href="/guide/">使い方</Link>
              <Link href="/#privacy">録音データの扱い</Link>
              <Link href="/#faq">よくある質問</Link>
              <Link href="/#pricing">料金</Link>
              <Link href="/#business">事業者の方へ</Link>
            </div>
            <div className="link-group">
              <h4>企業</h4>
              <Link href="/company/">私たちの考え</Link>
              <Link href="/about/">会社概要</Link>
              <Link href="/privacy/">プライバシーポリシー</Link>
              <Link href="/terms/">利用規約</Link>
              <Link href="/contact/">お問い合わせ</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>WatchMe</p>
        </div>
      </div>
    </footer>
  );
}
