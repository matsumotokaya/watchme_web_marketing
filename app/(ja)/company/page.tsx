import Reference from '@/components/Reference';
import { meta } from '@/lib/site';
export const metadata = meta('ja', 'company', '私たちの考え - WatchMe', '比べるのは、その子自身の「いつも」。WatchMe は診断も決めつけもせず、家族の会話を記録として残します。');

export default function CompanyPage() {
  return (
    <main className="vision-page">
      <section className="vision-section">
        <div className="vision-container">
          <h1 className="vision-title">比べるのは、<wbr />その子自身の<wbr />「いつも」</h1>

          <div className="vision-text">
            <p>
              毎日そばにいるからこそ、少しずつ進む変化は見えにくいものです。良くなったのか、変わらないのか。診察で「最近どうですか？」と聞かれても、記憶と印象だけではうまく言葉にできません。
            </p>
            <p>
              WatchMe は、いつもの会話を記録として残し、その日の出来事と、続けたときの変化を見えるようにします。比べる相手は、ほかの子でも、平均でもありません。平熱を知っているから熱に気づけるように、その子の「いつも」がわかれば、変化にも気づけます。
            </p>
            <p>
              WatchMe は診断をしません。「怒っていた」と決めつけず、「叱責が 3 回」と回数と言葉をそのまま見せます。何が変化の原因なのかを考えるのは、ご家族と専門家です。私たちは、その話し合いの土台になる記録をお届けします。
            </p>
          </div>
          <Reference lang="ja">
            運営: WatchMe Team<br />
            お問い合わせ: <a href="mailto:support@hey-watch.me">support@hey-watch.me</a>
          </Reference>
        </div>
      </section>
    </main>
  );
}
