import type { Locale } from '@/lib/site';
import styles from '@/app/(ja)/about/developer.module.css';

const profile = {
  ja: ['開発者', '音声×AIでこころを計る「WatchMe（ウォッチミー）」を開発しています。', 'アプリ開発の過程で気になったことや、調べたことを書いています。', '韻律カタログ'],
  en: ['Developer', 'I’m building WatchMe to explore what our voices can tell us about how we feel, with the help of AI.', 'I write about the questions that come up along the way and what I learn as I build the app.', 'Prosody Catalog'],
  'zh-Hans': ['开发者', '我正在开发 WatchMe，用声音和 AI 探索人的内心感受。', '我会写下开发过程中遇到的问题和查到的资料。', '韵律图鉴'],
  'zh-Hant': ['開發者', '我正在開發 WatchMe，透過聲音和 AI 探索人的內心感受。', '我會寫下開發過程中遇到的問題和查到的資料。', '韻律圖鑑'],
  ko: ['개발자', '목소리와 AI로 마음을 들여다보는 WatchMe를 개발하고 있습니다.', '앱을 만들면서 궁금했던 점과 조사한 내용을 글로 남깁니다.', '운율 카탈로그'],
};

export default function Developer({ lang }: { lang: Locale }) {
  const [label, intro, writing, channel] = profile[lang];
  return (
    <section aria-labelledby="developer-name" className={styles.profile}>
      <h2 id="developer-name"><span>{label}</span>WKFL</h2>
      <p>
        {intro}<br />
        {writing}
      </p>
      <div className={styles.links}>
        <a href="https://x.com/wkflstudio" aria-label={lang === 'ja' ? 'WKFLのX' : 'WKFL · X'}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 2h6.4l5.1 6.9L19.4 2h2.2l-7.1 8.3L22.9 22h-6.4l-5.6-7.7L4.2 22H2l7.9-9.1L2 2Zm3.2 1.6 12.1 16.8h2.4L7.6 3.6Z" fillRule="evenodd" />
          </svg>
        </a>
        <a href="https://note.com/wkflstudio" aria-label={lang === 'ja' ? 'WKFLのnote' : 'WKFL · note'}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 3.1c3.9 0 9-.2 12.8 0 4.9.2 6.9 2.4 7.1 7.6.1 2.9.1 6.2.1 10.2h-5.7v-9.5c-.1-2.3-.8-3-2.6-3.1-1.8-.1-3.1 0-6 0v12.6H2Z" />
          </svg>note
        </a>
        <a href="https://www.youtube.com/@inritsu-catalog" aria-label={channel + " (YouTube)"}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fillRule="evenodd" d="M12 3.6c-2.8 0-7.6.1-9.3.6A3.2 3.2 0 0 0 .5 6.5a31 31 0 0 0 0 11 3.2 3.2 0 0 0 2.2 2.3c1.7.5 6.5.6 9.3.6s7.6-.1 9.3-.6a3.2 3.2 0 0 0 2.2-2.3 31 31 0 0 0 0-11 3.2 3.2 0 0 0-2.2-2.3c-1.7-.5-6.5-.6-9.3-.6ZM9.6 8.4v7.2L16 12Z" />
          </svg>{channel}
        </a>
      </div>
    </section>
  );
}
