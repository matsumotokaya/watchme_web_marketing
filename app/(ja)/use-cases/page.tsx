import { meta } from '@/lib/site';
import Image from 'next/image';
import Link from 'next/link';
import copy from '@/lib/use-cases.json';
import styles from './stories.module.css';

export const metadata = meta('ja', 'use-cases', '父と娘、夫婦のユースケース | WatchMe', copy.intro);

export default function UseCases() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <p className={styles.label}>WatchMe　／　ユースケース</p>
        <h1>会話を記録して、<br />何に気づいた？</h1>
        <p>{copy.intro}</p>
        <div className={styles.links}>
          {copy.cases.map(c => <a key={c.id} href={'#' + c.id}>{c.label}の話を読む ↓</a>)}
        </div>
        {copy.cases.map((c, i) => (
          <article id={c.id} key={c.id}>
            <div className={styles.profile}>
              <Image src={`/images/stories/${c.id}.svg`} alt="" width={108} height={108} />
              <p className={styles.label}>0{i + 1}　{c.speaker}</p>
              <p className={styles.small}>インタビュー（フィクション）</p>
              <h2>{c.title}</h2>
              <p>{c.lead}</p>
            </div>
            <div>
              <h3>使い始めたきっかけは？</h3>
              <p>{c.why}</p>
              <h3>どんな場面を録音しましたか？</h3>
              <p>{c.how}</p>
              <figure>
                <figcaption>{c.scene}</figcaption>
                {c.dialog.map(([who, line]) => <p key={line}><b>{who}</b>{line}</p>)}
              </figure>
              <h3>読み返して、何に気づきましたか？</h3>
              <p>{c.insight}</p>
              <h3>{c.question}</h3>
              <p>{c.change}</p>
              {i === 0 && <a className={styles.next} href="#dinner">次は、夫婦の話を読む ↓</a>}
            </div>
          </article>
        ))}
        <aside>
          <h2>録音と共有の前に</h2>
          <p>{copy.consent}</p><p>{copy.limits}</p>
          <p className={styles.small}>{copy.note}</p>
          <div className={styles.links}>
            <Link href="/guide">録音とレポートの使い方 →</Link>
            <Link href="/privacy">データの取り扱い →</Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
