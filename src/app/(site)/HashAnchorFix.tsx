'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Hash links are landed by the browser before web fonts and images finish
 * changing layout. Re-seat the target once those assets settle so the heading
 * always ends up at its CSS scroll-margin offset.
 */
export default function HashAnchorFix() {
  const pathname = usePathname();

  useEffect(() => {
    const deadline = Date.now() + 3000;
    let cancelled = false;
    let userMoved = false;

    const markUserMoved = () => {
      userMoved = true;
    };
    for (const event of ['wheel', 'touchstart', 'keydown'] as const) {
      window.addEventListener(event, markUserMoved, { passive: true });
    }

    const correct = () => {
      if (cancelled || userMoved || Date.now() > deadline) return;
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      // Show the reveal chain first so the measured position is the final one,
      // not the pre-animation position.
      for (let node: Element | null = el; node && node !== document.body; node = node.parentElement) {
        if (node.classList.contains('will-animate')) {
          const el = node as HTMLElement;
          el.style.transition = 'none';
          el.classList.add('visible');
          void el.offsetHeight;
          el.style.transition = '';
        }
      }
      const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      const top = el.getBoundingClientRect().top;
      if (Math.abs(top - offset) <= 2) return;
      // Temporarily defeat html { scroll-behavior: smooth } so a native hash
      // animation cannot continue and override the correction.
      const root = document.documentElement;
      const previous = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, top + window.scrollY - offset);
      requestAnimationFrame(() => {
        root.style.scrollBehavior = previous;
      });
    };

    correct();
    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!cancelled) requestAnimationFrame(correct);
      });
    }
    window.addEventListener('load', correct, { once: true });
    window.addEventListener('hashchange', correct);
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(correct);
      ro.observe(document.body);
    }
    const timers = [
      window.setTimeout(correct, 250),
      window.setTimeout(correct, 750),
      window.setTimeout(correct, 1500),
      window.setTimeout(correct, 2500),
    ];

    return () => {
      cancelled = true;
      ro?.disconnect();
      window.removeEventListener('load', correct);
      window.removeEventListener('hashchange', correct);
      for (const event of ['wheel', 'touchstart', 'keydown'] as const) {
        window.removeEventListener(event, markUserMoved);
      }
      timers.forEach(window.clearTimeout);
    };
  }, [pathname]);

  return null;
}
