'use client';

import Image from 'next/image';
import Link from 'next/link';
import HeroParallax from '@/components/HeroParallax';
import { useState } from 'react';
import './lp.css';

const SCENES = [
  { title: '「最近どうですか？」に答えられない', body: '良くなったのか、変わらないのか。毎日一緒にいるのに、うまく言葉にできない。' },
  { title: '短い診察では伝えきれない', body: '家での様子を説明しきれず、帰り道に「あれも言えばよかった」と思う。' },
  { title: '始める前と後を比べられない', body: '療育、習いごと、家のルール。始める前と今を比べる記録が、手元にない。' },
  { title: '叱りすぎている気がする', body: 'どのくらい叱り、どのくらい褒めているのか。数えたことは一度もない。' },
];

const ABOUT = [
  { key: '録る', body: 'スマホを置いて、夕食や宿題の時間を録音。録るのは、自分でボタンを押した時間だけです。' },
  { key: '見える', body: '笑い、褒める、叱責、口論、泣く。会話の中の出来事を拾い、絵文字で 1 枚の絵にします。' },
  { key: '続ける', body: '1 週間、1 か月。続けるほど、変化が線になって見えてきます。' },
];

const STEPS = [
  { n: 'STEP 1', title: '録る', body: 'ご家族に伝えてから、ボタンを押して置くだけ。', img: '/images/lp/app_record.png', alt: '録音中の画面。波形、経過時間、「30分で自動的に終了します」の表示' },
  { n: 'STEP 2', title: '待つ', body: '数分で分析が終わり、通知が届きます。', img: '/images/lp/app_notification.png', alt: 'ロック画面に届いた「分析が完了しました」の通知' },
  { n: 'STEP 3', title: '見る', body: 'その日の出来事と要約を、アプリで確かめます。', img: '/images/lp/app_home_top.png', alt: 'ホーム画面。その日の Vibe と要約' },
];

const BEFORE = [
  { title: '録るのは、押したときだけ', body: '勝手に録り始めることはありません。1 回は最長 30 分で、自動的に止まります。' },
  { title: '録音中は、ひと目でわかる', body: 'アプリとロック画面に「録音中」と出ます。いつでも止められます。' },
  { title: '家族には、先に伝える', body: 'その場にいる人の了解を得てから始めます。ほかのお子さんがいるときは、その保護者にも。' },
  { title: 'いやがる日は、録らない', body: '録るかどうかは、毎回ご家族が決めます。気が進まない日は、お休みで構いません。' },
];

const VALUES = [
  { key: '診断しない', body: '医療的な診断や治療のためのものではありません。気になることは、専門家にご相談ください。' },
  { key: '決めつけない', body: '「怒っていた」ではなく「叱責が 3 回」。回数と、実際の言葉をそのまま見せます。' },
  { key: '原因を決めない', body: '何が変化の原因なのか。それを考えるのは、ご家族と専門家です。' },
  { key: '迷ったら聞く', body: 'AI は聞き違いや数え違いをすることがあります。迷ったところは、確認カードで聞きます。' },
];

const DATA = [
  { key: '音声', body: '分析が終わってから 3 日で、自動的に削除します。残るのは、「音声を残す」か「研究への協力」（どちらも任意）を選んだ場合だけです。' },
  { key: '分析結果', body: '文字起こしと分析結果は、アカウントの削除で消えます（共有した記録は共有先に残ります）。' },
  { key: '共有', body: 'ほかの利用者からは見えません。見られる利用者は、共有に招待された方だけです。' },
  { key: '保存と処理', body: '東京のサーバーに保存し、文字起こしと分析のために音声を外部の AI サービスへ送ります。文字起こしのサービスでは、音声と文字起こしが米国のサーバーにも保存されます。' },
  { key: 'AI の学習', body: '外部の AI サービスは、送ったデータが AI の学習に使われない契約・設定で利用します。WatchMe の分析の改善に音声を使うのは、「研究への協力」を選んだ場合だけです。' },
  { key: '送信の同意', body: 'はじめての録音の前に、データの送り先と送る内容を説明し、同意をいただきます。' },
];

const FAQ = [
  { q: 'きょうだいがいても使えますか。', a: '使えます。声は「本人」「大人」「ほかの子ども」に分けて記録します。' },
  { q: 'テレビがついていても大丈夫ですか。', a: 'テレビや動画の笑い声は、出来事として数えません。ふだんの食卓のままで構いません。' },
  { q: 'AI が間違えることはありますか。', a: 'あります。回数は、傾向を見るための目安です。確認カードに答えると、数え直します。' },
  { q: '録音中に、スマホは使えますか。', a: '使えます。ほかのアプリを使っていても、画面を閉じても、録音は続きます。' },
  { q: 'かんしゃくやぐずりも、数えられますか。', a: '泣く、言い合いは数えます。かんしゃく、ぐずりなどは、順次加えていきます。' },
  { q: '合わなかったら、やめられますか。', a: '設定から、いつでもアカウントを削除できます。記録も一緒に消えます。' },
];

const BASELINE_POINTS: [number, number][] = [
  [80, 324], [116, 300], [151, 342], [187, 288], [223, 314], [258, 360], [294, 306], [330, 282], [365, 330], [401, 132],
  [437, 270], [472, 322], [508, 348], [544, 298], [579, 314], [615, 276], [650, 338], [686, 366], [722, 480], [757, 374],
  [793, 324], [829, 293], [864, 310], [900, 283],
];

const WAVE = [40, 70, 110, 60, 150, 220, 130, 90, 180, 260, 320, 240, 160, 100, 200, 280, 340, 260, 180, 120, 220, 300, 200, 140, 90, 170, 240, 150, 100, 60, 120, 80, 50, 30];

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    gender: '',
    age: '',
    comment: '',
    website: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch('/api/early-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error(`status ${response.status}`);
      alert('お申し込みありがとうございます。公開の準備ができしだい、メールでご連絡します。');
      setIsModalOpen(false);
      setFormData({ name: '', email: '', gender: '', age: '', comment: '', website: '' });
    } catch {
      setSubmitError('送信できませんでした。時間をおいてもう一度お試しいただくか、support@hey-watch.me までメールでご連絡ください。');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main>
      <HeroParallax />
      {/* Hero Section (key visual: unchanged) */}
      <section className="hero">
        <div className="hero-bg-layers">
          <div className="hero-bg-layer hero-bg-blue"></div>
          <div className="hero-bg-layer hero-bg-green"></div>
          <div className="hero-bg-layer hero-bg-yellow"></div>
        </div>

        <div className="hero-person-blue-layer">
          <Image
            src="/images/hero_people_002.png"
            alt=""
            className="hero-person-blue-image"
            width={400}
            height={600}
          />
        </div>

        <div className="hero-person-green-layer">
          <Image
            src="/images/hero_people_003.png"
            alt=""
            className="hero-person-green-image"
            width={400}
            height={600}
          />
        </div>

        <div className="hero-logo hero-logo-top">
          <Image src="/images/symbol_wire_001.svg" alt="" width={200} height={200} />
        </div>
        <div className="hero-logo hero-logo-middle">
          <Image src="/images/symbol_001.svg" alt="WatchMe" width={200} height={200} />
        </div>
        <div className="hero-logo hero-logo-bottom">
          <Image src="/images/symbol_wire_001.svg" alt="" width={200} height={200} />
        </div>

        <div className="hero-device-layer">
          <Image
            src="/images/hero_device_001.png"
            alt=""
            className="hero-device-image"
            width={400}
            height={600}
          />
          <Image src="/images/heart_purple_front_001.png" alt="" className="hero-device-icon hero-device-icon-1" width={160} height={160} />
          <Image src="/images/heart_purple_front_001.png" alt="" className="hero-device-icon hero-device-icon-2" width={80} height={80} />
          <Image src="/images/heart_purple_front_001.png" alt="" className="hero-device-icon hero-device-icon-3" width={240} height={240} />
        </div>

        <div className="hero-content-layer">
          <div className="hero-container">
            <div className="hero-content">
              <h1 className="hero-title">WatchMe | ウォッチミー</h1>
              <p className="hero-description">
                いつもの会話から、こころの変化が見える。<br />
                録音するだけで、その日の出来事と、続けたときの変化がわかるアプリ
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="lp">
        {/* Intro */}
        <section className="lp-section lp-intro">
          <div className="lp-container">
            <p className="lp-eyebrow">保護者のみなさまへ</p>
            <h2 className="lp-display">いつもの会話から、<br />こころの変化が見える。</h2>
            <p className="lp-body lp-narrow">
              録音するだけ。AI が家族の会話を聞き取り、その日の出来事と、続けたときの変化を見えるようにするアプリです。
            </p>
            <div className="lp-pills">
              <span className="lp-pill-o">iPhone・Android・タブレット対応</span>
            </div>
          </div>
        </section>

        {/* Scenes */}
        <section className="lp-section" id="scenes">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">はじめに</p>
              <h2 className="lp-title">こんな場面はありませんか</h2>
            </div>
            <div className="lp-grid2">
              {SCENES.map((s) => (
                <div className="lp-card" key={s.title}>
                  <h3 className="lp-h3">{s.title}</h3>
                  <p className="lp-body">{s.body}</p>
                </div>
              ))}
            </div>
            <p className="lp-lead lp-quote">記憶と印象だけで、子どもの変化を追いかけるのはむずかしい。</p>
          </div>
        </section>

        {/* Statement */}
        <section className="lp-section lp-green">
          <div className="lp-container lp-statement">
            <div>
              <h2 className="lp-display">記憶ではなく、<br />記録で振り返る。</h2>
              <p className="lp-bodyb">
                毎日そばにいるからこそ、少しずつ進む変化は見えにくいもの。<br />
                WatchMe は、録った時間の会話から出来事を拾い、あとから振り返れる形にします。
              </p>
            </div>
            <svg className="lp-wave" viewBox="0 0 544 360" aria-hidden="true">
              {WAVE.map((h, i) => (
                <rect key={i} x={i * 16} y={180 - h / 2} width="10" height={h} rx="5" fill="#FFFFFF" />
              ))}
            </svg>
          </div>
        </section>

        {/* About */}
        <section className="lp-section" id="features">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">WatchMe とは</p>
                <h2 className="lp-title">録るだけで、出来事と変化が見える</h2>
              </div>
              <p className="lp-lead">家族の会話を AI が聞き取り、<br />出来事を数え、短い要約にまとめます。</p>
              <div className="lp-rows">
                {ABOUT.map((r) => (
                  <div className="lp-row" key={r.key}>
                    <h3 className="lp-rowk">{r.key}</h3>
                    <p className="lp-rowv">{r.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lp-phone-wrap">
              <Image src="/images/lp/app_home.png" alt="WatchMe のホーム画面。その日の Vibe と要約、録音ごとの絵" width={1263} height={2640} className="lp-phone" />
            </div>
          </div>
        </section>

        {/* How to */}
        <section className="lp-section lp-tint" id="howto">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">使い方</p>
              <h2 className="lp-title">録って、待って、見る</h2>
            </div>
            <div className="lp-steps">
              {STEPS.map((s) => (
                <div className="lp-step" key={s.n}>
                  <p className="lp-label">{s.n}</p>
                  <h3 className="lp-h3">{s.title}</h3>
                  <p className="lp-body">{s.body}</p>
                  <div className="lp-step-img">
                    <Image src={s.img} alt={s.alt} width={1263} height={1690} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Before recording */}
        <section className="lp-section" id="before">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">録る前に</p>
              <h2 className="lp-title">録るときは、家族にひとこと</h2>
            </div>
            <div className="lp-grid2">
              {BEFORE.map((s) => (
                <div className="lp-card" key={s.title}>
                  <h3 className="lp-h3">{s.title}</h3>
                  <p className="lp-body">{s.body}</p>
                </div>
              ))}
            </div>
            <p className="lp-lead lp-quote">見張るためではなく、家族の様子を覚えておくために。</p>
          </div>
        </section>

        {/* What you can see 1: one recording */}
        <section className="lp-section lp-tint">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">わかること 1　録音 1 回</p>
              <h2 className="lp-title">1 回の録音が、1 枚の絵になる</h2>
            </div>
            <div className="lp-media-row">
              <Image src="/images/lp/app_spot.png" alt="夕食 24 分の録音の絵。中央の線より上に笑い・楽しい場面・褒める、下に叱責の絵文字が並び、後ろに声の強さの波。褒めるの絵文字から発言の吹き出し" width={2580} height={1452} className="lp-media" />
              <div className="lp-rows lp-rows-stack">
                <div className="lp-rowc"><p className="lp-label">線より上　ポジティブな場面</p><p className="lp-bodyb">😄 笑い　👏 褒める　😊 楽しい場面</p></div>
                <div className="lp-rowc"><p className="lp-label">線より下　ネガティブな場面</p><p className="lp-bodyb">😠 叱責　💢 口論　😢 泣く</p></div>
                <div className="lp-rowc"><p className="lp-label">うしろの波</p><p className="lp-bodyb">その場の声の強さ</p></div>
                <div className="lp-rowc"><p className="lp-label">絵文字を押すと</p><p className="lp-body">時刻、誰から誰へ、実際の言葉。その場面の音声も聞けます。</p></div>
              </div>
            </div>
            <p className="lp-note">画面は開発中のイメージです。音声を聞けるのは録音から 3 日間（残す設定にすると、その後も聞けます）。</p>
          </div>
        </section>

        {/* What you can see 2: one day */}
        <section className="lp-section">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">わかること 2　1 日</p>
                <h2 className="lp-title">その日の様子が、ひと目でわかる</h2>
              </div>
              <div className="lp-rows">
                <div className="lp-row"><h3 className="lp-rowk">ひとこと</h3><p className="lp-rowv">その日の雰囲気の目安「Vibe」と、録った分の要約。Vibe は −100〜+100 の目安で、成績ではありません。</p></div>
                <div className="lp-row"><h3 className="lp-rowk">出来事</h3><p className="lp-rowv">褒める 5 回、笑い 3 回、叱責 2 回など、種類ごとの回数が並びます。</p></div>
                <div className="lp-row"><h3 className="lp-rowk">誰から誰へ</h3><p className="lp-rowv">誰が誰を褒め、誰が誰を叱ったか。印象的なやりとりは、発言のまま残ります。</p></div>
              </div>
              <p className="lp-lead lp-quote">叱った回数は、親の成績ではありません。<br />その日の疲れや忙しさも映る、気づくための数です。</p>
            </div>
            <div className="lp-panel-wrap">
              <Image src="/images/lp/app_day.png" alt="1 日の画面。Vibe +26 と要約、この日の出来事の回数、誰から誰へと、そのときの発言" width={1760} height={2024} className="lp-panel-img" />
            </div>
          </div>
        </section>

        {/* What you can see 3: over time */}
        <section className="lp-section lp-tint">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">わかること 3　続けたとき</p>
              <h2 className="lp-title">続けるほど、変化が線になる</h2>
            </div>
            <div className="lp-media-row">
              <Image src="/images/lp/app_report.png" alt="レポート画面。過去 30 日間の叱責の回数の折れ線と、その前の 30 日間の点線、「夕食の間はタブレットをしまう」というメモ" width={2580} height={1452} className="lp-media" />
              <div className="lp-rows lp-rows-stack">
                <div className="lp-rowc"><p className="lp-label">前の期間と重ねる</p><p className="lp-body">過去 7・30・90 日の推移を、その前の期間と重ねて表示します。</p></div>
                <div className="lp-rowc"><p className="lp-label">メモを残す</p><p className="lp-body">新しいルール、行事、寝不足。書いておけば、前後を見比べられます。</p></div>
                <div className="lp-rowc"><p className="lp-label">同じ場面を録る</p><p className="lp-body">夕食など、同じ場面を録り続けると、変化がわかりやすくなります。</p></div>
              </div>
            </div>
            <p className="lp-note">画面は開発中のイメージです。数値は架空の例です。</p>
          </div>
        </section>

        {/* What you can see 4: sharing */}
        <section className="lp-section">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">使いみち　人に見せるとき</p>
                <h2 className="lp-title">診察や面談に、<br />家での様子を持っていける</h2>
              </div>
              <div className="lp-rows">
                <div className="lp-row"><h3 className="lp-rowk">見せる</h3><p className="lp-rowv">診察や面談の場でアプリを開いて、「今月はこうでした」を一緒に確かめられます。</p></div>
                <div className="lp-row"><h3 className="lp-rowk">印刷する</h3><p className="lp-rowv">1 か月の経過を、1〜2 枚のレポートに。PDF で出力して印刷できます。</p></div>
                <div className="lp-row"><h3 className="lp-rowk">共有する</h3><p className="lp-rowv">共有した相手は、録音と分析結果を見られます。相手を「閲覧のみ」にすることもできます。</p></div>
              </div>
              <p className="lp-lead lp-quote">話し合いの土台になる記録が、手元に残ります。</p>
            </div>
            <div className="lp-sheet-wrap">
              <Image src="/images/lp/report_print.png" alt="印刷用レポートの例。30 日間の叱責と褒めるの回数の推移、日ごとの絵文字の帯" width={1780} height={1834} className="lp-sheet" />
            </div>
          </div>
          <div className="lp-container"><p className="lp-note">レポートは開発中のイメージです。回数は AI が数えたもので、誤りを含むことがあります。</p></div>
        </section>

        {/* Baseline */}
        <section className="lp-section lp-tint">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">考え方</p>
              <h2 className="lp-title">比べるのは、その子自身の「いつも」</h2>
            </div>
            <div className="lp-media-row">
              <div className="lp-chart">
                <svg viewBox="0 0 980 600" role="img" aria-label="28 日間の折れ線。ほとんどの日は緑の帯「いつもの範囲」の中にあり、1 日だけ大きく上に、1 日だけ大きく下に外れている">
                  <rect x="60" y="228" width="860" height="168" rx="16" fill="#DDF0E4" />
                  <line x1="60" y1="528" x2="920" y2="528" stroke="#171914" strokeWidth="2" />
                  <polyline points={BASELINE_POINTS.map((p) => p.join(',')).join(' ')} fill="none" stroke="#171914" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                  {BASELINE_POINTS.map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r={i === 9 || i === 18 ? 12 : 6} fill={i === 9 || i === 18 ? '#00AA64' : '#FFFFFF'} stroke="#171914" strokeWidth="3" />
                  ))}
                  <text x="60" y="64" className="lp-chart-t">1 日に笑った回数（例）</text>
                  <text x="920" y="214" textAnchor="end" className="lp-chart-t lp-chart-g">いつもの範囲</text>
                  <text x="428" y="142" className="lp-chart-t">いつもより多い日</text>
                  <text x="700" y="490" textAnchor="end" className="lp-chart-t">いつもより少ない日</text>
                  <text x="60" y="572" className="lp-chart-s">1 日目</text>
                  <text x="920" y="572" textAnchor="end" className="lp-chart-s">28 日目</text>
                </svg>
              </div>
              <div className="lp-baseline-text">
                <p className="lp-lead">比べる相手は、ほかの子でも、平均でもありません。</p>
                <p className="lp-body">平熱を知っているから、熱に気づける。その子の「いつも」がわかれば、変化にも気づけます。</p>
                <p className="lp-body">いつもと違う日は、良し悪しではなく、振り返るきっかけです。</p>
                <p className="lp-note">毎日のように録ると、2〜4 週間ほどで、その子の「いつも」が見えてきます。</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="lp-section">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">大切にしていること</p>
                <h2 className="lp-title">診断も、決めつけもしない</h2>
              </div>
              <div className="lp-rows">
                {VALUES.map((r) => (
                  <div className="lp-row" key={r.key}>
                    <h3 className="lp-rowk lp-rowk-wide">{r.key}</h3>
                    <p className="lp-rowv">{r.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lp-phone-wrap">
              <Image src="/images/lp/app_question.png" alt="確認カードの画面。「ここで叱ったり、止めたりしていますか？」とたずね、いいえ・わからない・はい で答える" width={1263} height={2640} className="lp-phone" />
            </div>
          </div>
        </section>

        {/* Data */}
        <section className="lp-section lp-tint" id="privacy">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">プライバシー</p>
              <h2 className="lp-title">録音したデータは、こう扱う</h2>
            </div>
            <div className="lp-rows">
              {DATA.map((r) => (
                <div className="lp-row" key={r.key}>
                  <h3 className="lp-rowk lp-rowk-wide">{r.key}</h3>
                  <p className="lp-rowv">{r.body}</p>
                </div>
              ))}
            </div>
            <p className="lp-note">くわしくは、<Link href="/privacy/">プライバシーポリシー</Link>をご覧ください。</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="lp-section" id="faq">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">よくある質問</p>
              <h2 className="lp-title">始める前に、気になること</h2>
            </div>
            <div className="lp-faq">
              {FAQ.map((f) => (
                <div className="lp-rowc" key={f.q}>
                  <p className="lp-bodyb">{f.q}</p>
                  <p className="lp-body">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Devices */}
        <section className="lp-section lp-tint" id="devices">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">対応デバイス</p>
              <h2 className="lp-title">いつものスマホでも、タブレットでも使える</h2>
            </div>
            <div className="lp-devices">
              <div className="lp-device">
                <div className="lp-device-visual lp-device-app">
                  <Image src="/images/lp/app_tablet.png" alt="タブレット版の画面" width={2312} height={1632} className="lp-device-tablet" />
                  <Image src="/images/lp/app_home.png" alt="スマートフォン版のホーム画面" width={1263} height={2640} className="lp-device-phone" />
                </div>
                <h3 className="lp-h3">WatchMe アプリ</h3>
                <div className="lp-pills">
                  <span className="lp-pill-o">iPhone</span>
                  <span className="lp-pill-o">Android</span>
                  <span className="lp-pill-o">タブレット</span>
                </div>
                <p className="lp-body">画面を閉じても、ロック中も録音は続きます。撮りためた動画や、音声ファイルからも分析できます。</p>
              </div>
              <div className="lp-device">
                <div className="lp-device-visual">
                  <Image src="/images/lp/observer.png" alt="手のひらにのせた、黒い円盤型の小さな録音デバイス" width={1026} height={405} className="lp-device-photo" />
                  <span className="lp-pill lp-coming">Coming Soon</span>
                </div>
                <h3 className="lp-h3">Observer（オブザーバー）</h3>
                <div className="lp-pills"><span className="lp-pill-o">専用の録音デバイス</span></div>
                <p className="lp-body">リビングに置くタイプと、手のひらサイズのタイプ。スマホを操作しなくても、決めた時間だけ録音できます。</p>
              </div>
            </div>
            <p className="lp-note">Observer は開発中です。写真はイメージです。</p>
          </div>
        </section>

        {/* Pricing */}
        <section className="lp-section" id="pricing">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">料金（予定）</p>
              <h2 className="lp-title">無料で始めて、続けるなら月額 980 円</h2>
            </div>
            <div className="lp-plans">
              <div className="lp-plan">
                <p className="lp-label">フリー</p>
                <p className="lp-price"><span className="lp-num">0</span><span className="lp-unit">円</span></p>
                <div className="lp-plan-rule" />
                <h3 className="lp-h3">毎月 60 クレジット</h3>
                <p className="lp-body">録音 1 時間分</p>
              </div>
              <div className="lp-plan lp-plan-dark">
                <p className="lp-label">スタンダード</p>
                <p className="lp-price"><span className="lp-num">980</span><span className="lp-unit">円／月</span></p>
                <div className="lp-plan-rule" />
                <h3 className="lp-h3">毎月 600 クレジット</h3>
                <p className="lp-body">録音 10 時間分</p>
              </div>
              <div className="lp-plan-note">
                <h3 className="lp-h3">1 クレジット ＝ 録音 1 分</h3>
                <p className="lp-body">フリーは、30 分の録音 2 回分。まず試すための枠です。</p>
                <p className="lp-body">スタンダードは、1 日 20 分を 30 日続けられる枠です。</p>
                <p className="lp-note">クレジットは、ご登録日から 1 か月ごとに、プランの数に戻ります（毎月 1 日ではありません）。使わなかった分は、次の月に繰り越されません。使い切っても、記録はいつでも見られます。</p>
              </div>
            </div>
            <div className="lp-rows">
              <div className="lp-row">
                <h3 className="lp-rowk lp-rowk-xl">どちらのプランでも</h3>
                <p className="lp-rowv">録音の絵、1 日の要約、週や月のレポート、共有。機能はすべて同じです。</p>
              </div>
            </div>
            <p className="lp-note">料金とプランは予定で、変更になる場合があります。動画や音声の取り込みも、1 分で 1 クレジットです。</p>
          </div>
        </section>

        {/* Start */}
        <section className="lp-section lp-start" id="start">
          <div className="lp-container lp-start-inner">
            <div className="lp-start-main">
              <div className="lp-head">
                <p className="lp-eyebrow">始め方</p>
                <h2 className="lp-title">サンプルから、<br />見てみませんか</h2>
              </div>
              <div className="lp-rows">
                <div className="lp-row"><p className="lp-rown">1</p><p className="lp-rowv">アプリを入れる（App Store・Google Play で公開予定）</p></div>
                <div className="lp-row"><p className="lp-rown">2</p><p className="lp-rowv">サンプルモードで、架空の記録を見る（登録不要）</p></div>
                <div className="lp-row"><p className="lp-rown">3</p><p className="lp-rowv">家族にひとこと伝えて、最初の 1 回を録る（無料）</p></div>
              </div>
              <div className="lp-cta">
                <button className="lp-btn" onClick={() => setIsModalOpen(true)}>公開のお知らせを受け取る</button>
                <Link href="/contact/" className="lp-btn-o">お問い合わせ</Link>
              </div>
            </div>
            <div className="lp-start-photo">
              <Image src="/images/lp/photo_laugh.png" alt="顔を見合わせて笑う母親と男の子" width={1536} height={1024} />
            </div>
          </div>
        </section>

        {/* Business */}
        <section className="lp-section lp-night" id="business">
          <div className="lp-container lp-split">
            <div className="lp-split-main">
              <div className="lp-head">
                <p className="lp-eyebrow">事業者の方へ　WATCHME BUSINESS</p>
                <h2 className="lp-title">医療・福祉・教育の<br />現場でも使える</h2>
              </div>
              <p className="lp-body">児童精神科や小児科、ソーシャルワーカー、児童発達支援・放課後等デイサービス、学校。支援にたずさわる方へのプランをご用意しています。</p>
              <div className="lp-rows">
                <div className="lp-row"><h3 className="lp-rowk">タブレット</h3><p className="lp-rowv">担当するお子さんの記録を、1 つの画面で見られます。</p></div>
                <div className="lp-row"><h3 className="lp-rowk">面談・支援</h3><p className="lp-rowv">保護者との面談や、支援を振り返るときの材料に。</p></div>
              </div>
              <div className="lp-cta">
                <Link href="/contact/" className="lp-btn">導入のご相談</Link>
              </div>
              <p className="lp-note">ご家庭の記録が、事業者に自動で伝わることはありません。診断や治療のためのものではありません。</p>
            </div>
            <div className="lp-business-img">
              <Image src="/images/lp/app_tablet.png" alt="タブレット版の画面。分析対象の一覧と、選んだ子どもの 30 日間の集計と推移" width={2312} height={1632} />
            </div>
          </div>
        </section>

        {/* Numbers */}
        <section className="lp-section lp-tint" id="numbers">
          <div className="lp-container">
            <div className="lp-head">
              <p className="lp-eyebrow">参考　背景にある数字</p>
              <h2 className="lp-title">困りごとを抱える子と家庭は、少なくない</h2>
            </div>
            <div className="lp-numbers">
              <div className="lp-number">
                <p className="lp-price"><span className="lp-num">8.8</span><span className="lp-unit">%</span></p>
                <p className="lp-body">公立小中学校の通常の学級で、担任らの回答から「学習面または行動面で著しい困難を示す」とされた子どもの割合（推定値）</p>
                <p className="lp-note">医師の診断による数字ではなく、発達障害のある子の割合でもありません。</p>
              </div>
              <div className="lp-number">
                <p className="lp-price"><span className="lp-num">3</span><span className="lp-unit">か月以上</span></p>
                <p className="lp-body">発達障害の専門的医療機関 27 か所のうち、半数を超える 14 か所での、初診までの待機期間</p>
                <p className="lp-note">2017 年公表の調査。全国平均ではありません。</p>
              </div>
              <div className="lp-number">
                <p className="lp-price"><span className="lp-num">64.7</span><span className="lp-unit">%</span></p>
                <p className="lp-body">初診を待つあいだに「今後の見通しが立たないことへの不安」があったと答えた家族らの割合</p>
                <p className="lp-note">当事者・家族会を通じた Web 調査（2025 年、235 件、複数回答）。</p>
              </div>
            </div>
            <p className="lp-note">
              出典：文部科学省「通常の学級に在籍する特別な教育的支援を必要とする児童生徒に関する調査結果」（2022 年）／総務省行政評価局「発達障害者支援に関する行政評価・監視 結果報告書」（2017 年）／厚生労働省 令和 7 年度障害者総合福祉推進事業「療育手帳その他関連諸施策との運用上の課題および発達障害の初診ニーズに向けた取り組みに関する実態調査 報告書」（実施：三菱UFJリサーチ&amp;コンサルティング、2026 年 3 月）。WatchMe は、受診や診断の代わりになるものではありません。
            </p>
          </div>
        </section>
      </div>

      {/* Early access modal */}
      {isModalOpen && (
        <div className="contact-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="contact-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="contact-modal-close"
              onClick={() => setIsModalOpen(false)}
              aria-label="閉じる"
            >
              ×
            </button>
            <h2 className="contact-modal-title">公開のお知らせを受け取る</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">お名前 *</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="form-input" />
              </div>

              <div className="form-group">
                <label htmlFor="email">メールアドレス *</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="gender">性別</label>
                  <select id="gender" name="gender" value={formData.gender} onChange={handleChange} className="form-input">
                    <option value="">選択してください</option>
                    <option value="male">男性</option>
                    <option value="female">女性</option>
                    <option value="other">その他</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="age">年齢</label>
                  <input type="number" id="age" name="age" value={formData.age} onChange={handleChange} min="0" max="150" className="form-input" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="comment">コメント</label>
                <textarea id="comment" name="comment" value={formData.comment} onChange={handleChange} rows={5} className="form-input form-textarea"></textarea>
              </div>

              <div className="form-honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input type="text" id="website" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
              </div>

              <p className="form-note">
                ご入力いただいた情報は、公開のご案内のためだけに使います。取り扱いは<a href="/privacy/" target="_blank" rel="noopener noreferrer">プライバシーポリシー</a>をご覧ください。
              </p>

              {submitError && (
                <p className="form-error" role="alert">{submitError}</p>
              )}

              <button type="submit" className="btn-submit" disabled={isSubmitting}>
                {isSubmitting ? '送信中…' : '送信'}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
