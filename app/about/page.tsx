import styles from './developer.module.css';

export const metadata = {
  title: '会社概要 - WatchMe',
  description: 'WatchMe を運営する WatchMe Team のビジョン。ニューロダイバーシティの実現。',
};

export default function AboutPage() {
  return (
    <main className="vision-page">
      <section className="vision-section">
        <div className="vision-container">
          <p className="vision-lead">会社概要　VISION</p>
          <h1 className="vision-title">ニューロダイバーシティの実現</h1>

          <div className="vision-text">
            <p>
              すべての人は、異なる脳と身体を持っています。しかし、社会はまだそれを受け入れられるほど成熟していません。私たちは人を定型／非定型で分類することで「発達障害」を生み出しています。
            </p>
            <p>
              もし、こころを可視化するテクノロジーがあるなら「自分たち」と「彼ら」を分かつ境界線など存在しないことが分かるはずです。本当の意味で、すべての人が、神経学的多様性を受容できたなら「発達障害」という言葉は不要です。そもそも「まともな人間」など最初から存在しないのです。
            </p>
            <section aria-labelledby="developer-name" className={styles.profile}>
              <h2 id="developer-name"><span>開発者</span>WKFL</h2>
              <p>
                音声×AIでこころを計る「WatchMe（ウォッチミー）」を開発しています。<br />
                アプリ開発の過程で気になったことや、調べたことを書いています。
              </p>
              <div className={styles.links}>
                <a href="https://x.com/wkflstudio" aria-label="WKFLのX">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 2h6.4l5.1 6.9L19.4 2h2.2l-7.1 8.3L22.9 22h-6.4l-5.6-7.7L4.2 22H2l7.9-9.1L2 2Zm3.2 1.6 12.1 16.8h2.4L7.6 3.6Z" fillRule="evenodd" />
                  </svg>
                </a>
                <a href="https://note.com/wkflstudio" aria-label="WKFLのnote">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 3.1c3.9 0 9-.2 12.8 0 4.9.2 6.9 2.4 7.1 7.6.1 2.9.1 6.2.1 10.2h-5.7v-9.5c-.1-2.3-.8-3-2.6-3.1-1.8-.1-3.1 0-6 0v12.6H2Z" />
                  </svg>note
                </a>
                <a href="https://www.youtube.com/@inritsu-catalog" aria-label="韻律カタログ（YouTube）">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 3.6c-2.8 0-7.6.1-9.3.6A3.2 3.2 0 0 0 .5 6.5a31 31 0 0 0 0 11 3.2 3.2 0 0 0 2.2 2.3c1.7.5 6.5.6 9.3.6s7.6-.1 9.3-.6a3.2 3.2 0 0 0 2.2-2.3 31 31 0 0 0 0-11 3.2 3.2 0 0 0-2.2-2.3c-1.7-.5-6.5-.6-9.3-.6ZM9.6 8.4v7.2L16 12Z" />
                  </svg>韻律カタログ
                </a>
              </div>
            </section>
            <p>
              運営: WatchMe Team<br />
              お問い合わせ: support@hey-watch.me
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
