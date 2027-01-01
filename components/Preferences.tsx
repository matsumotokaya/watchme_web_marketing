'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Locale, locales, pathFor, preference } from '@/lib/site';

const notice = 'wm-notice';
function save(key: string, value: string) {
  document.cookie = `${key}=${value}; Path=/; Max-Age=${value ? 15552000 : 0}; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
}

export function Languages({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const page = pathname.slice(pathFor(lang, '').length);
  return (
    <div className="languages" role="group" aria-label={lang === 'ja' ? '言語' : 'Language'}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.5" ry="10" /><path d="M2 12h20" />
      </svg>
      {locales.map(code => (
        <a key={code} href={pathFor(code, page) + (!page && code === 'ja' ? '?lang=ja' : '')}
          hrefLang={code} lang={code} aria-label={code === 'ja' ? '日本語' : 'English'}
          aria-current={lang === code ? 'page' : undefined}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            save(preference, code);
            const target = new URL(event.currentTarget.href);
            const query = new URLSearchParams(location.search);
            query.delete('lang');
            query.forEach((value, key) => target.searchParams.append(key, value));
            target.hash = location.hash;
            location.assign(target);
          }}>{code.toUpperCase()}</a>
      ))}
    </div>
  );
}

export function CookieNotice({ lang }: { lang: Locale }) {
  const en = lang === 'en';
  const [open, setOpen] = useState(false);
  const [reset, setReset] = useState(false);
  useEffect(() => {
    setOpen(!document.cookie.split('; ').includes(notice + '=1'));
  }, []);
  const title = en ? 'Cookie settings' : 'Cookie 設定';
  return (
    <>
      <button className="settings" onClick={() => { setReset(false); setOpen(true); }}>{title}</button>
      {open && <aside className="cookie-notice" aria-label={title}>
        <p>{en
          ? 'We use cookies for 180 days to remember your language choice and when you close this notice. We use no advertising or analytics cookies. Cloudflare measures visits and site performance without cookies.'
          : '選んだ言語と、この案内を閉じたことを Cookie に180日間保存します。広告・分析用の Cookie は使いません。Cloudflare が Cookie を使わずにアクセス状況や表示速度などを計測します。'}{' '}
          <a href={pathFor(lang, 'privacy') + '#cookies'}>{en ? 'Privacy Policy' : 'プライバシーポリシー'}</a>
        </p>
        <button className="settings" onClick={() => {
          save(preference, '');
          save(notice, '');
          setReset(true);
        }}>{en ? 'Clear preferences' : '設定を消去'}</button>
        <button className="dismiss" onClick={() => { if (!reset) save(notice, '1'); setOpen(false); }}>
          {en ? 'Close' : '閉じる'}
        </button>
        {reset && <p role="status">{en ? 'Cleared. Your next visit will use your browser language.' : '消去しました。次回トップではブラウザの言語を使います。'}</p>}
      </aside>}
    </>
  );
}
