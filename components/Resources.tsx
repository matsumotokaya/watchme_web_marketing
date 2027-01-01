import Image from 'next/image';
import { meta, type Locale } from '@/lib/site';
import { ui } from '@/lib/ui';
import resources from '@/lib/resources.json';
import ResourcePlayer from './ResourcePlayer';
import styles from './Resources.module.css';

const { video, articles } = resources;

const copy = {
  ja: ['声の抑揚や、会話を読み解くAIの仕組みを、開発者のWKFLが動画と記事で紹介します。', '最新動画', '動画を再生', 'YouTubeで見る', '記事一覧', 'noteでもっと読む'],
  en: ['WatchMe developer WKFL explores how voices change and how AI interprets conversations. Videos and articles are in Japanese.', 'Latest video', 'Play video', 'Watch on YouTube', 'Articles', 'More on note'],
  'zh-Hant': ['WatchMe 開發者 WKFL 透過日文影片與文章，介紹聲音的抑揚變化，以及 AI 如何解讀對話。', '最新影片', '播放影片', '在 YouTube 觀看', '文章列表', '在 note 閱讀更多'],
  'zh-Hans': ['WatchMe 开发者 WKFL 通过日语视频和文章，介绍声音的抑扬变化以及 AI 如何解读对话。', '最新视频', '播放视频', '在 YouTube 观看', '文章列表', '在 note 阅读更多'],
  ko: ['WatchMe 개발자 WKFL이 목소리의 높낮이와 AI가 대화를 분석하는 원리를 소개합니다. 영상과 글은 일본어로 제공됩니다.', '최신 영상', '영상 재생', 'YouTube에서 보기', '글 목록', 'note에서 더 읽기'],
};

export function resourceMetadata(lang: Locale) {
  return meta(lang, 'resources', ui.resources[lang] + ' | WatchMe', copy[lang][0]);
}

export default function Resources({ lang }: { lang: Locale }) {
  const [intro, latest, play, watch, heading, more] = copy[lang];
  return (
    <main className={styles.page}>
      <h1>{ui.resources[lang]}</h1>
      <p>{intro}</p>
      <section className={styles.feature}>
        <ResourcePlayer id={video.id} title={video.title} play={play} />
        <div>
          <span className={styles.label}>{latest}</span>
          <h2 lang="ja">{video.title}</h2>
          <a href={`https://www.youtube.com/watch?v=${video.id}`}>{watch} <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section>
        <div className={styles.row}>
          <h2>{heading}</h2>
          <a href="https://note.com/wkflstudio">{more} <span aria-hidden="true">↗</span></a>
        </div>
        <ul className={styles.list}>
          {articles.map(article => (
            <li key={article.id}>
              <a href={`https://note.com/wkflstudio/n/${article.id}`} lang="ja">
                <Image src={`/images/resources/${article.id}.png`} width={1280} height={670} alt="" />
                <div className={styles.byline}>note <time dateTime={article.date}>{article.date.replaceAll('-', '.')}</time><span aria-hidden="true">↗</span></div>
                <h3>{article.title}</h3>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
