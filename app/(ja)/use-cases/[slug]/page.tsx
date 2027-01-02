import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { origin } from '@/lib/site';
import articles from '@/lib/case-articles.json';
import { CaseGrid, Cover } from '@/components/CaseGrid';
import s from '@/components/Cases.module.css';

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

async function getArticle({ params }: Props) {
  const { slug } = await params;
  return articles.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const item = await getArticle(props);
  const canonical = origin + '/use-cases/' + item.slug;
  const title = item.title.join('') + ' | WatchMe 活用事例';
  return { title, description: item.summary, alternates: { canonical },
    openGraph: { type: 'article', url: canonical, title, description: item.summary } };
}

export default async function CaseArticle(props: Props) {
  const item = await getArticle(props);
  const related = articles.filter(other => other.slug !== item.slug).slice(0, 3);
  return <main className={s.page}>
    <div className={s.inner}>
      <Link className={s.back} href="/use-cases">←　活用事例一覧</Link>
      <article>
        <div className={s.intro}>
          <div>
            <p className={s.label}>CASE {item.id}　／　{item.byline}</p>
            <h1>{item.title.map(line => <span key={line}>{line}</span>)}</h1>
          </div>
          <Cover item={item} />
        </div>
        <div className={s.body}>
          {item.blocks.map((block, i) => 'dialogue' in block && block.dialogue ?
            <figure key={i}>
              <ol className={s.exchange}>
                {block.dialogue.map(([speaker, words], index) =>
                  <li key={index}><b>{speaker}</b><span>{words}</span></li>)}
              </ol>
              <figcaption>{block.caption}</figcaption>
            </figure> : 'image' in block && block.image ?
            <figure key={block.image}>
              <a href={block.image} target="_blank" rel="noopener">
                <Image src={block.image} width={1840} height={block.height} alt={block.alt} />
                <span>レポートを拡大する ↗</span>
              </a>
              <figcaption>{block.caption}</figcaption>
            </figure> : block.heading ? <h2 key={block.heading}>{block.heading}</h2> : <p key={i}>{block.text}</p>)}
          <p className={s.disclosure}>※プライバシーに配慮し、登場人物の名前はすべて仮名とし、事例にはフィクションを交えています。</p>
          <aside>
            録音する前に全員の同意を得て、共有する相手や範囲も確認してください。AIが発言や話者を取り違える場合があります。{item.anchor === 'visit' && 'WatchMeで診断や薬の効果の判定はできません。'}
            <Link href="/guide">録音とレポートの使い方 →</Link>
          </aside>
        </div>
      </article>
      <section className={s.related}>
        <h2>ほかの活用事例</h2>
        <CaseGrid items={related} />
        <Link className={s.back} href="/use-cases">活用事例一覧へ →</Link>
      </section>
    </div>
  </main>;
}
