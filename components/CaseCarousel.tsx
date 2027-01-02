'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import s from './Cases.module.css';

export default function CaseCarousel({ children }: { children: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState({ first: 1, last: 1, total: 1 });

  useEffect(() => {
    const track = wrapper.current!.firstElementChild as HTMLElement;
    function update() {
      const slides = Array.from(track.children);
      const left = track.getBoundingClientRect().left;
      const visible = slides.filter(slide => {
        const rect = slide.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        return center >= left && center <= left + track.clientWidth;
      });
      if (!visible.length) return;
      const first = slides.indexOf(visible[0]) + 1;
      const last = first + visible.length - 1;
      setRange(old => old.first === first && old.last === last && old.total === slides.length
        ? old : { first, last, total: slides.length });
    }
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', update);
    };
  }, []);

  function move(step: number) {
    const track = wrapper.current!.firstElementChild as HTMLElement;
    const target = track.children[range.first - 1 + step];
    if (target) track.scrollBy({ left: target.getBoundingClientRect().left - track.getBoundingClientRect().left });
  }

  return <div className={s.carousel} role="region" aria-label="活用事例" aria-roledescription="カルーセル">
    <div className={s.controls}>
      <span aria-live="polite" aria-atomic="true">
        {range.first}{range.last !== range.first && '–' + range.last} / {range.total}
      </span>
      <button type="button" aria-label="前の事例" aria-controls="case-track" disabled={range.first === 1} onClick={() => move(-1)}>←</button>
      <button type="button" aria-label="次の事例" aria-controls="case-track" disabled={range.last === range.total} onClick={() => move(1)}>→</button>
    </div>
    <div ref={wrapper} id="case-track">{children}</div>
  </div>;
}
