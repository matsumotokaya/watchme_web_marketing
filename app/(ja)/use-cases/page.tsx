import { meta } from '@/lib/site';
import Link from 'next/link';
import articles from '@/lib/case-articles.json';
import { CaseGrid } from '@/components/CaseGrid';
import s from '@/components/Cases.module.css';

export const metadata = meta('ja', 'use-cases', '活用事例 | WatchMe', '診察での説明、夫婦の会話、カフェの定例ミーティング、発達相談。WatchMeの活用事例を紹介します。');

export default function UseCases() {
  return <main className={s.page}>
    <div className={s.inner}>
      <Link href="/#use-cases" className={s.back}>←　トップページ</Link>
      <h1 className={s.indexTitle}>活用事例</h1>
      <CaseGrid heading="h2" items={articles} />
    </div>
  </main>;
}
