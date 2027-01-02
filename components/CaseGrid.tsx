import Image from 'next/image';
import Link from 'next/link';
import type articles from '@/lib/case-articles.json';
import s from './Cases.module.css';

type Story = typeof articles[number];

export function Cover({ item }: { item: Story }) {
  return <div className={s.cover} data-theme={item.anchor} aria-hidden="true">
    {item.anchor === 'restaurant' ? (
      <>
        <div className={s.photo}>
          <svg viewBox="0 0 140 120" fill="none">
            <path fill="#f5d6ac" d="M0 0h140v120H0z"/>
            <circle cx="70" cy="62" r="56" fill="#fffaf2"/>
            <circle cx="70" cy="62" r="47" fill="#ac5627"/>
            <circle cx="70" cy="60" r="43" fill="#efae57"/>
            <circle cx="70" cy="60" r="38" fill="#ffefd1"/>
            {[30, 16].map((r, ring) => Array.from({ length: ring ? 6 : 12 }, (_, i) =>
              <g key={i} transform={`rotate(${i * (ring ? 60 : 30)} 70 60) translate(70 ${60-r})`}>
                <path fill="#cd342d" d="M-7 0C-9-12 9-12 7 0Q0 18-7 0"/>
                <path stroke="#ffb088" strokeWidth="2" strokeLinecap="round" d="M-3-4l-1 3"/>
              </g>))}
            <circle cx="70" cy="60" r="7" fill="#b32023"/>
            <path fill="#48804e" d="M70 60Q53 62 57 47Q69 48 70 60Q70 46 85 46Q84 60 70 60"/>
          </svg>
          いちごのタルト
        </div>
        <div className={s.question}>写真だったら、<br />私が撮りましょうか？</div>
      </>
    ) : item.anchor === 'visit' || item.anchor === 'support' ? (
      <div className={s.sheet}>
        <Image src={`/images/stories/monthly-report-sample-${item.id}.png`} alt="" width={1840} height={2250} />
      </div>
    ) : (
      <div className={s.dialogue}><span>ああ、まあ。</span><span>結局、どう思うの？</span><span>え、何が？</span></div>
    )}
    {item.anchor === 'support' ? <div className={s.supportNote}>夕食の記録<br /><b>30</b>分 × <b>30</b>日</div> : item.anchor !== 'restaurant' && <Image className={s.face} src={`/images/stories/${item.anchor}.svg`} width={180} height={180} alt="" />}
  </div>;
}

export function CaseGrid({ items, heading: Heading = "h3" }: { items: Story[]; heading?: "h2" | "h3" }) {
  return <div className={s.grid}>
    {items.map(item => <Link key={item.slug} id={item.anchor} className={s.card} href={'/use-cases/' + item.slug}>
      <Cover item={item} />
      <div>
        <p className={s.label}>CASE {item.id}　／　{item.byline}</p>
        <Heading>{item.title.map(line => <span key={line}>{line}</span>)}</Heading>
        <p className={s.summary}>{item.summary}</p>
        <span className={s.more}>続きを読む →</span>
      </div>
    </Link>)}
  </div>;
}
