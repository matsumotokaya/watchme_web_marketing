import { meta } from '@/lib/site';
import Home from '@/components/Home';

export const metadata = meta('en', '', 'WatchMe | Everyday conversations at a glance', 'Visualize everyday communication on your iPhone. Revisit words, laughter and other moments on a timeline and see how conversations change over time.');

export default function Page() {
  return <Home lang="en" />;
}
