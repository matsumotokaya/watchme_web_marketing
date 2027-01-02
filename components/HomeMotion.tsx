'use client';

import { useEffect } from 'react';
import { type Locale, pathFor } from '@/lib/site';

// Sections that moved to their own page. Old links such as /#pricing still arrive here.
const moved: Record<string, string> = { '#pricing': 'pricing', '#numbers': 'company#numbers' };

export default function HomeMotion({ lang }: { lang: Locale }) {
  useEffect(() => {
    function forward() {
      const page = moved[location.hash];
      if (!page) return;
      const target = new URL(pathFor(lang, page), location.origin);
      const query = new URLSearchParams(location.search);
      query.delete('lang');
      target.search = query.toString();
      location.replace(target);
    }
    forward();
    window.addEventListener('hashchange', forward);
    return () => window.removeEventListener('hashchange', forward);
  }, [lang]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const items = document.querySelectorAll<HTMLElement>('.lp-section > .lp-container > *');
    const hero = document.querySelector('.lp-hero');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) {
          hero.classList.toggle('offscreen', !entry.isIntersecting);
        } else if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: '0px 0px -4% 0px' });
    if (hero) observer.observe(hero);
    if (!motion.matches) {
      const below = Array.from(items).filter(el => el.getBoundingClientRect().top >= window.innerHeight);
      for (const el of below) {
        el.classList.add('reveal-pending');
        observer.observe(el);
      }
    }
    return () => {
      observer.disconnect();
      items.forEach(el => el.classList.remove('reveal-pending'));
      hero?.classList.remove('offscreen');
    };
  }, []);
  return null;
}
