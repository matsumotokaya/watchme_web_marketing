import { meta } from '@/lib/site';
import Home from '@/components/Home';

export const metadata = meta('ja', '', 'WatchMe - いつもの会話を、ひと目で振り返る', 'WatchMe は、日々のコミュニケーションを可視化する iPhone アプリです。録音した会話から AI が言葉や笑い声を拾い、やりとりの流れや日々の変化を振り返れます。');

export default function Page() {
  return <Home lang="ja" />;
}
