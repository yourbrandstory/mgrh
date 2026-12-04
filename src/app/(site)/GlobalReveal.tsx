'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function GlobalReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Support Us has its own animation and must stay outside the shared system.
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>('main section:not(:first-of-type), main [data-mg-card]'),
    ).filter((el) => !el.closest('[data-mg-no-reveal], [data-support-animate]'));

    // A direct hash target and its ancestors should be shown immediately, so
    // the browser lands the anchor without a reveal transition.
    const hashId = decodeURIComponent(location.hash.slice(1));
    const hashTarget = hashId ? document.getElementById(hashId) : null;
    const hashChain = new Set<Element>();
    for (let el: Element | null = hashTarget; el && el !== document.body; el = el.parentElement) {
      hashChain.add(el);
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );

    nodes.forEach((el, index) => {
      if (hashChain.has(el)) {
        el.classList.add('visible');
        return;
      }
      if (el.classList.contains('visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible');
        return;
      }
      el.style.setProperty('--mg-reveal-delay', `${Math.min(index, 5) * 80}ms`);
      el.classList.add('will-animate');
      io.observe(el);
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
