import { meta } from '@/lib/site';
export const metadata = meta('ja', 'about', '会社概要 - WatchMe', 'WatchMe を運営する WatchMe Team のビジョン。ニューロダイバーシティの実現。');

// The company page. Not incorporated yet (2026-12): for now it carries the vision only.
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
