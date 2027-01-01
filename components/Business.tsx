import Image from 'next/image';
import Link from 'next/link';
import { type Locale, meta, pathFor } from '@/lib/site';
import { ui } from '@/lib/ui';
import styles from './Business.module.css';

const copy = {
  ja: {
    title: '日々の会話を、支援や対話の手がかりに。',
    intro: 'WatchMe は、会話の中で交わされた言葉や声の変化を可視化します。医療機関での診察や、療育・放課後等デイサービスでの支援、学校での面談、企業の人事・労務チームによる職場の対話など、さまざまな場面で活用できます。',
    note: '録音や共有の前に、関係する方の同意を得てください。記録が組織に自動で共有されることはありません。診断や治療を目的としたサービスではありません。',
    alt: '日々の会話を振り返る月次レポートの見本',
  },
  en: {
    title: 'Bring everyday conversations into care and dialogue.',
    intro: 'WatchMe helps you see the words people used and how their voices changed. Review a conversation during a medical appointment, in developmental and after-school support, at a school meeting or with a workplace HR team.',
    note: 'Get consent from everyone involved before recording or sharing. Records are never shared automatically with organizations. WatchMe is not intended for diagnosis or treatment.',
    alt: 'Sample monthly conversation report in Japanese',
  },
  'zh-Hans': {
    title: '从日常对话中找到沟通与支持的线索',
    intro: 'WatchMe 将对话中的言语和声音变化以直观的方式呈现。医疗机构问诊、儿童发展支持、课后服务、学校面谈和企业人力资源团队的员工沟通，都可以参考这些记录。',
    note: '录音或分享前，请先征得相关人员的同意。记录不会自动分享给机构。WatchMe 不用于诊断或治疗。',
    alt: '日语对话月报示例',
  },
  'zh-Hant': {
    title: '從日常對話中找到溝通與支持的線索',
    intro: 'WatchMe 以視覺化方式呈現對話中的話語及聲音變化。醫療院所看診、兒童早期療育、課後照顧、學校面談與企業人資團隊的員工溝通，都能參考這些紀錄。',
    note: '錄音或分享前，請先取得相關人員的同意。紀錄不會自動分享給機構。WatchMe 不用於診斷或治療。',
    alt: '日文對話月報範例',
  },
  ko: {
    title: '일상의 대화에서 소통과 지원의 실마리를 찾아보세요.',
    intro: 'WatchMe는 대화에서 오간 말과 목소리의 변화를 시각화합니다. 의료기관의 진료, 아동 발달 지원과 방과 후 돌봄, 학교 상담, 기업 인사·노무팀의 직원 면담 등 다양한 현장에서 활용할 수 있습니다.',
    note: '녹음하거나 공유하기 전에 관련된 분들의 동의를 받으세요. 기록은 기관에 자동으로 공유되지 않습니다. WatchMe는 진단이나 치료를 위한 서비스가 아닙니다.',
    alt: '일본어 월간 대화 보고서 예시',
  },
};

export function businessMetadata(lang: Locale) {
  return meta(lang, 'business', ui.business[lang] + ' | WatchMe', copy[lang].intro);
}

export default function Business({ lang }: { lang: Locale }) {
  const t = copy[lang];
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <section>
          <p className={styles.label}>{ui.business[lang]}</p>
          <h1>{t.title}</h1>
          <p className={styles.intro}>{t.intro}</p>
          <div className={styles.actions}>
            <Link href={pathFor(lang, 'contact?purpose=materials')}>{ui.materials[lang]}</Link>
            <Link href={pathFor(lang, 'contact?purpose=business')}>{ui.contact[lang]}</Link>
          </div>
          <p className={styles.note}>{t.note}</p>
        </section>
        <Image src="/images/lp/report_print.png" alt={t.alt} width={1780} height={1834} priority />
      </div>
    </main>
  );
}
