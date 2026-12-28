import Link from 'next/link';
import copy from '@/lib/use-cases.json';
import styles from './stories.module.css';

export const metadata = {
  title: '診察、学校、夫婦での3つの活用例 | WatchMe',
  description: '宿題の声かけと返事を主治医や先生に伝える。夕食でのひと言を二人で見直す。家庭の会話を振り返る例を紹介します。',
};

export default function UseCases() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <p className={styles.label}>WatchMe　／　3つの活用例</p>
        <h1>家でのひと言を、<br />次の相談につなげる。</h1>
        <p>WatchMeで家族の会話を録音すると、声をかけたときの言葉も、返ってきたひと言も、あとから一緒に振り返れます。</p>
        <p className={styles.small}>{copy.intro} 会話はすべて例です。</p>
        <div className={styles.links}>
          {copy.cases.map(c => <a key={c.id} href={'#' + c.id}>{c.label} ↓</a>)}
        </div>
        {copy.cases.map((c, i) => (
          <article id={c.id} key={c.id}>
            <div>
              <p className={styles.label}>0{i + 1}　{c.label}</p>
              <p className={styles.small}>{c.source}</p>
              <h2>{c.title.replace('、', '、\n')}</h2>
              <p>{c.context}</p>
            </div>
            <div>
              <p>{c.record}</p>
              <figure>
                <figcaption>会話の例</figcaption>
                {c.dialog.map(([who, line]) => <p key={line}><b>{who}</b>{line}</p>)}
              </figure>
              <p>{c.review}</p>
            </div>
          </article>
        ))}
        <aside>
          <h2>録音と共有の前に</h2>
          <p>{copy.consent}</p><p>{copy.limits}</p>
          <p className={styles.small}>{copy.intro} {copy.note}</p>
          <div className={styles.links}>
            <Link href="/guide">録音とレポートの使い方 →</Link>
            <Link href="/privacy">データの取り扱い →</Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
