'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * A continuously auto-scrolling row that can also be moved by hand:
 * touch swipe on phones, mouse drag and trackpad sideways scroll on desktop.
 * Children must be two identical sets (the second one aria-hidden) so the loop
 * is seamless. Auto-scroll pauses while the user interacts and resumes 4s later.
 */
export default function DragMarquee({
  children,
  className,
  trackClassName,
  speed = 0.5,
}: {
  children: ReactNode;
  className?: string;
  trackClassName?: string;
  speed?: number;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = viewportRef.current;
    const track = trackRef.current;
    if (!el || !track) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setWidth = () => (track.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
    let pos = 0;
    let raf = 0;
    let pausedUntil = 0;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;
    let visible = true;

    const wrap = () => {
      const w = setWidth();
      if (w <= 0) return;
      if (el.scrollLeft >= w) el.scrollLeft -= w;
      else if (el.scrollLeft <= 0) el.scrollLeft += w;
      pos = el.scrollLeft;
    };

    const tick = () => {
      const w = setWidth();
      if (!reduced && visible && w > 0 && !dragging && Date.now() > pausedUntil) {
        pos += speed;
        if (pos >= w) pos -= w;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
          })
        : null;
    io?.observe(el);

    const point = (e: MouseEvent | TouchEvent) => ('touches' in e ? e.touches[0] : e).clientX;
    const onDown = (e: MouseEvent | TouchEvent) => {
      dragging = true;
      moved = false;
      startX = point(e);
      startLeft = el.scrollLeft;
      pausedUntil = Date.now() + 4000;
    };
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging) return;
      const dx = point(e) - startX;
      if (Math.abs(dx) > 5) moved = true;
      el.scrollLeft = startLeft - dx;
      if (el.scrollLeft >= setWidth() || el.scrollLeft <= 0) {
        wrap();
        startLeft = el.scrollLeft + dx;
      }
      pausedUntil = Date.now() + 4000;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      pos = el.scrollLeft;
      pausedUntil = Date.now() + 4000;
    };
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      el.scrollLeft += e.deltaX;
      wrap();
      pausedUntil = Date.now() + 4000;
    };
    const onDragStart = (e: Event) => e.preventDefault();

    el.addEventListener('mousedown', onDown);
    el.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('mousemove', onMove);
    el.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('mouseup', onUp);
    el.addEventListener('touchend', onUp);
    el.addEventListener('touchcancel', onUp);
    el.addEventListener('click', onClick, true);
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('dragstart', onDragStart);
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      el.removeEventListener('mousedown', onDown);
      el.removeEventListener('touchstart', onDown);
      window.removeEventListener('mousemove', onMove);
      el.removeEventListener('touchmove', onMove);
      window.removeEventListener('mouseup', onUp);
      el.removeEventListener('touchend', onUp);
      el.removeEventListener('touchcancel', onUp);
      el.removeEventListener('click', onClick, true);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('dragstart', onDragStart);
    };
  }, [speed]);

  return (
    <div
      ref={viewportRef}
      className={className}
      style={{ overflow: 'hidden', cursor: 'grab', touchAction: 'pan-y', userSelect: 'none' }}
    >
      <div ref={trackRef} className={trackClassName} style={{ animation: 'none' }}>
        {children}
      </div>
    </div>
  );
}
