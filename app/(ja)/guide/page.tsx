import { meta } from '@/lib/site';
import Link from 'next/link';

export const metadata = meta('ja', 'guide', '使い方 - WatchMe', 'WatchMe の使い方。録音のしかた、結果の見かた、使える時間、データの扱い。');

// The page the welcome mail points to (platform docs/release.md, the section on the mails).
export default function GuidePage() {
  return (
    <main className="policy-page">
      <div className="policy-container">
        <div className="policy-header">
          <h1>使い方</h1>
          <p className="policy-date">最終更新日: 2026年12月6日</p>
        </div>

        <p className="policy-intro">
          WatchMe は、夕食や宿題の時間など、家庭のふだんの会話を iPhone で録音して、その時間に何があったかをふり返るためのアプリです。このページでは、はじめての録音から結果の見かたまでをご案内します。
        </p>

        <p className="policy-intro">
          <Link className="underline" href="/use-cases">父と娘、夫婦のユースケースを読む（フィクション） →</Link>
        </p>

        <div className="policy-section">
          <h2>1. 録音する</h2>
          <ul>
            <li>ホームの録音ボタンを押すと、録音が始まります。iPhone をテーブルなど、みんなの声が届く場所に置いてください。</li>
            <li>画面を消しても、録音は続きます。ロック画面に経過時間と停止ボタンが出ます。</li>
            <li>1 回の録音は最大 30 分です。30 分たつと自動で止まります。</li>
            <li>録音の前に、その場にいるご家族の了解を得てください。</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>2. 結果を見る</h2>
          <ul>
            <li>録音を止めると、分析が始まります。数分で終わり、通知でお知らせします。</li>
            <li>結果には、その時間の流れ（タイムライン）、まとめの文章、ポジティブな場面と気になる場面が、実際の言葉と一緒に並びます。</li>
            <li>聞き取りや、誰の発言かの判断には、まちがいが含まれることがあります。気になるところは、アプリが出す確認の質問に答えると記録が直ります。</li>
            <li>WatchMe の分析は、診断や治療を目的とするものではありません。</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>3. 使える時間</h2>
          <ul>
            <li>WatchMe は現在、アーリーアクセス期間中です。ご登録時の無料録音枠は時期によって変わり、付与を休止することもあります。残り時間は録音画面でご確認ください。</li>
            <li>無料枠はご登録時の一度限りです。付与時間が変わっても、すでに登録した方の残り時間は変わりません。</li>
            <li>録音した長さの分だけ減ります。iPhone に保存した音声や動画を取り込んだ場合も同じです。</li>
            <li>録音中に残りの時間がなくなると、そこで録音が止まります。それまでに録音した分は分析されます。</li>
            <li>残りの時間は、録音の画面でご確認いただけます。</li>
            <li>ご利用枠の追加につきましては、準備が整い次第ご案内いたします。</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>4. 家族や支援者と一緒に見る</h2>
          <ul>
            <li>お子さま（分析対象）の記録は、ほかのアカウントと共有できます。共有された人は、録音と結果を見ることができます。</li>
            <li>月ごとのレポートと録音ごとのレポートは、印刷や PDF にできます。面談などで一緒に見るときにお使いください。</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>5. データの扱い</h2>
          <ul>
            <li>録音した音声は、分析が終わってから 3 日で削除します。場面を聞き直すために残す設定にもできます。</li>
            <li>アカウントを削除すると、録音、分析の結果、プロフィールはすべて削除されます。</li>
            <li>くわしくは<a href="/privacy">プライバシーポリシー</a>と<a href="/terms">利用規約</a>をご覧ください。</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>お問い合わせ</h2>
          <p>
            ご質問やお困りのことは、<a href="/contact">お問い合わせ</a>のページ、または <a href="mailto:support@hey-watch.me">support@hey-watch.me</a> までお寄せください。
          </p>
        </div>
      </div>
    </main>
  );
}
