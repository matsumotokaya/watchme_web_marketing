'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './Resources.module.css';

export default function ResourcePlayer({ id, title, play }: { id: string; title: string; play: string }) {
  const [active, setActive] = useState(false);
  return (
    <div className={styles.player}>
      {active ? (
        <iframe
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" aria-label={play + ' · ' + title} onClick={() => setActive(true)}>
          <Image src={`/images/resources/${id}.jpg`} width={1280} height={720} alt="" priority />
          <svg aria-hidden="true" viewBox="0 0 68 48"><rect width="68" height="48" rx="12" fill="#f03" /><path d="M28 14v20l18-10z" fill="white" /></svg>
        </button>
      )}
    </div>
  );
}
