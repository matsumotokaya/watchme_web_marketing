'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ui } from '@/lib/ui';
import { Locale, languageLabels, languageNames, locales, pathFor, preference } from '@/lib/site';

const notice = 'wm-notice';
function save(key: string, value: string) {
  document.cookie = `${key}=${value}; Path=/; Max-Age=${value ? 15552000 : 0}; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
}

export function Languages({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const page = pathname.slice(pathFor(lang, '').length);
  const [expanded, setExpanded] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!expanded) return;
    function outside(event: PointerEvent) {
      if (!wrap.current?.contains(event.target as Node)) setExpanded(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [expanded]);
  return (
    <div className="languages" ref={wrap}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false); }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          setExpanded(false);
          wrap.current?.querySelector('button')?.focus();
        }
      }}>
      <button type="button" aria-label={ui.language[lang] + ' · ' + languageNames[lang]}
        aria-expanded={expanded} aria-controls="language-list" onClick={() => setExpanded(!expanded)}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.5" ry="10" /><path d="M2 12h20" />
      </svg>
        {languageLabels[lang]}
        <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
      </button>
      <div hidden={!expanded} id="language-list">
      {locales.map(code => (
        <a key={code} href={pathFor(code, page) + (!page && code === 'ja' ? '?lang=ja' : '')}
          hrefLang={code} lang={code}
          aria-current={lang === code ? 'page' : undefined}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            save(preference, code);
            setExpanded(false);
            if (lang === code) return;
            const target = new URL(event.currentTarget.href);
            const query = new URLSearchParams(location.search);
            query.delete('lang');
            query.forEach((value, key) => target.searchParams.append(key, value));
            target.hash = location.hash;
            location.assign(target);
          }}>{languageNames[code]}</a>
      ))}
      </div>
    </div>
  );
}

export function CookieNotice({ lang }: { lang: Locale }) {
  const [open, setOpen] = useState(false);
  const [reset, setReset] = useState(false);
  useEffect(() => {
    setOpen(!document.cookie.split('; ').includes(notice + '=1'));
  }, []);
  const banner = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = banner.current;
    if (!open || !element || !window.ResizeObserver) return;
    const footer = element.closest('footer');
    const observer = new ResizeObserver(() => {
      footer?.style.setProperty('--notice-height', element.offsetHeight + 'px');
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      footer?.style.removeProperty('--notice-height');
    };
  }, [open]);
  const title = ui.cookies[lang];
  return (
    <>
      <button className="settings" onClick={() => { setReset(false); setOpen(true); }}>{title}</button>
      {open && <aside ref={banner} className="cookie-notice" aria-label={title}>
        <p>{ui.notice[lang]}{' '}
          <a href={pathFor(lang, 'privacy') + '#cookies'}>{ui.privacy[lang]}</a>
        </p>
        <button className="settings" onClick={() => {
          save(preference, '');
          save(notice, '');
          setReset(true);
        }}>{ui.clear[lang]}</button>
        <button className="dismiss" onClick={() => { if (!reset) save(notice, '1'); setOpen(false); }}>
          {ui.close[lang]}
        </button>
        {reset && <p role="status">{ui.cleared[lang]}</p>}
      </aside>}
    </>
  );
}
