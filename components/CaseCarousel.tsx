'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import s from './Cases.module.css';

export default function CaseCarousel({ children }: { children: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState({ first: 1, last: 1, total: 1 });

  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [touching, setTouching] = useState(false);

  useEffect(() => {
    let inView = false;
    const updateVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.5;
      updateVisibility();
    }, { threshold: 0.5 });
    observer.observe(wrapper.current!);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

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
    const index = range.first - 1 + step;
    const wrap = index < 0 || index >= range.total;
    const target = track.children[(index + range.total) % range.total];
    if (target) track.scrollBy({
      left: target.getBoundingClientRect().left - track.getBoundingClientRect().left,
      behavior: wrap ? 'instant' : 'auto',
    });
  }

  const single = range.first === range.last && range.total > 1;
  return <div className={s.carousel} role="region" aria-label="活用事例" aria-roledescription="カルーセル"
    onTouchStart={() => setTouching(true)} onTouchEnd={() => setTouching(false)} onTouchCancel={() => setTouching(false)}
    onFocus={e => { if (e.target.matches('a:focus-visible')) setPaused(true); }}>
    <div className={s.controls}>
      <span>{range.first}–{range.last} / {range.total}</span>
      <button type="button" aria-label="前の事例" aria-controls="case-track" disabled={!single && range.first === 1} onClick={() => move(-1)}>←</button>
      <button type="button" aria-label="次の事例" aria-controls="case-track" disabled={!single && range.last === range.total} onClick={() => move(1)}>→</button>
      {single && <>
        <div className={s.progress} aria-hidden="true">
          {visible && <div key={range.first} style={{ animationPlayState: paused || touching ? 'paused' : 'running' }}
            onAnimationEnd={() => move(1)} />}
        </div>
        <button className={s.pause} type="button" aria-label={paused ? '自動送りを再開' : '自動送りを一時停止'}
          onClick={() => setPaused(!paused)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M4 2L14 8L4 14Z' : 'M4 2h3v12H4zM9 2h3v12H9z'} />
          </svg>
        </button>
      </>}
    </div>
    <div ref={wrapper} id="case-track">{children}</div>
  </div>;
}
