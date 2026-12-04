'use client';

import { useEffect } from 'react';

/**
 * Slow, soft page scrolling for mouse-wheel users on desktop.
 * - Only runs on devices with a fine pointer (mouse/trackpad), never on phones.
 * - Skipped when the user prefers reduced motion.
 * - Leaves keyboard, scrollbar, anchor links and pinch-zoom (Ctrl+wheel) native.
 * - Lets inner scroll areas (popups, menus, carousels) scroll normally.
 */
const EASE = 0.085; // lower = softer / slower glide
const WHEEL_MULTIPLIER = 0.9;

function canScrollInside(start: EventTarget | null, deltaY: number): boolean {
  let el = start instanceof Element ? start : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const style = window.getComputedStyle(el);
    const scrollable = /(auto|scroll|overlay)/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 1;
    if (scrollable) {
      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
    }
    el = el.parentElement;
  }
  return false;
}

export default function SmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.documentElement;
    let target = window.scrollY;
    let current = window.scrollY;
    let frame = 0;
    let animating = false;
    const originalBehavior = root.style.scrollBehavior;

    const maxScroll = () => Math.max(0, root.scrollHeight - window.innerHeight);

    const step = () => {
      current += (target - current) * EASE;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        window.scrollTo(0, current);
        animating = false;
        root.style.scrollBehavior = originalBehavior;
        return;
      }
      window.scrollTo(0, current);
      frame = window.requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return; // sideways scroll stays native
      if (canScrollInside(event.target, event.deltaY)) return;

      let delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 40; // lines
      else if (event.deltaMode === 2) delta *= window.innerHeight; // pages

      event.preventDefault();
      if (!animating) {
        current = window.scrollY;
        target = window.scrollY;
      }
      target = Math.min(maxScroll(), Math.max(0, target + delta * WHEEL_MULTIPLIER));

      if (!animating) {
        animating = true;
        root.style.scrollBehavior = 'auto';
        frame = window.requestAnimationFrame(step);
      }
    };

    // If something else scrolls the page (keyboard, anchor link, scrollbar),
    // stop gliding so we never fight it.
    const stop = () => {
      if (!animating) return;
      window.cancelAnimationFrame(frame);
      animating = false;
      root.style.scrollBehavior = originalBehavior;
    };
    const onKey = () => stop();
    const onPointerDown = () => stop();

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('hashchange', stop);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('hashchange', stop);
      window.cancelAnimationFrame(frame);
      root.style.scrollBehavior = originalBehavior;
    };
  }, []);

  return null;
}
