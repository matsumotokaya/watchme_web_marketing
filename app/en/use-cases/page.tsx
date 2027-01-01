import { meta } from '@/lib/site';
import Image from 'next/image';
import Link from 'next/link';
import copy from '@/lib/use-cases-en.json';
import styles from '@/app/(ja)/use-cases/stories.module.css';

export const metadata = meta('en', 'use-cases', 'Family conversations | WatchMe', 'Two fictional interviews explore what a father and a couple notice when they revisit everyday conversations.');

export default function UseCases() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <p className={styles.label}>WatchMe / Stories</p>
        <h1>What do you notice when you revisit a conversation?</h1>
        <p>{copy.intro}</p>
        <div className={styles.links}>
          {copy.cases.map(c => <a key={c.id} href={'#' + c.id}>{c.label} ↓</a>)}
        </div>
        {copy.cases.map((c, i) => (
          <article id={c.id} key={c.id}>
            <div className={styles.profile}>
              <Image src={`/images/stories/${c.id}.svg`} alt="" width={108} height={108} />
              <p className={styles.label}>0{i + 1}　{c.speaker}</p>
              <p className={styles.small}>Fictional interview</p>
              <h2>{c.title}</h2>
              <p>{c.lead}</p>
            </div>
            <div>
              <h3>What made you try WatchMe?</h3>
              <p>{c.why}</p>
              <h3>What did you record?</h3>
              <p>{c.how}</p>
              <figure>
                <figcaption>{c.scene}</figcaption>
                {c.dialog.map(([who, line]) => <p key={line}><b>{who}</b>{line}</p>)}
              </figure>
              <h3>What stood out when you read it back?</h3>
              <p>{c.insight}</p>
              <h3>{c.question}</h3>
              <p>{c.change}</p>
              {i === 0 && <a className={styles.next} href="#dinner">Next, read the couple’s story ↓</a>}
            </div>
          </article>
        ))}
        <aside>
          <h2>Before recording or sharing</h2>
          <p>{copy.consent}</p><p>{copy.limits}</p>
          <p className={styles.small}>{copy.note}</p>
          <div className={styles.links}>
            <Link href="/en/guide">How to record and use reports →</Link>
            <Link href="/en/privacy">How we handle data →</Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
