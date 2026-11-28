'use client';

import { useEffect, useRef, useState } from 'react';
import { aboutSections } from './data';
import styles from './about.module.css';

const MAX_W = 1800;
const SECTION_IDS = ['who', 'history', 'vision', 'why', 'location'];

export default function AboutJumpBar() {
  const [showJump, setShowJump] = useState(false);
  const [headerH, setHeaderH] = useState(101);
  const [barH, setBarH] = useState(96);
  const [activeId, setActiveId] = useState('');
  const jumpBarRef = useRef<HTMLDivElement>(null);
  const anchorCorrected = useRef(false);

  useEffect(() => {
    const header = document.querySelector('header') as HTMLElement | null;
    const bar = jumpBarRef.current;
    const measure = () => {
      if (header) {
        const hh = Math.round(header.getBoundingClientRect().height);
        if (hh) setHeaderH((prev) => (hh !== prev ? hh : prev));
      }
      if (bar) {
        const bh = Math.ceil(bar.getBoundingClientRect().height);
        if (bh) setBarH((prev) => (bh !== prev ? bh : prev));
      }
    };
    measure();
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      if (header) ro.observe(header);
      if (bar) ro.observe(bar);
    }
    const onScroll = () => {
      setShowJump((prev) => {
        const show = window.scrollY > 420;
        return show !== prev ? show : prev;
      });
      const line = headerH + barH + 40;
      let active = '';
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      });
      setActiveId((prev) => (active !== prev ? active : prev));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      ro?.disconnect();
    };
  }, [headerH, barH]);

  // A direct hash load scrolls before the measured jump-bar height is known.
  // Re-seat it once so the heading lands at the same offset as a normal click.
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!SECTION_IDS.includes(id)) return;
    const deadline = Date.now() + 1200;
    const correct = () => {
      if (Date.now() > deadline) return;
      const el = document.getElementById(id);
      if (!el) return;
      const offset = headerH + barH + 58;
      const current = el.getBoundingClientRect().top;
      if (Math.abs(current - offset) <= 4) return;
      window.scrollTo({ top: current + window.scrollY - offset, behavior: 'instant' });
      anchorCorrected.current = true;
    };
    const frame = requestAnimationFrame(correct);
    const timers = [window.setTimeout(correct, 250), window.setTimeout(correct, 800)];
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(window.clearTimeout);
    };
  }, [headerH, barH]);

  // The sections are rendered on the server with default measurements; keep
  // their scroll offset in sync once the header and jump bar are measured.
  useEffect(() => {
    const sectionTop = `${headerH + barH + 58}px`;
    SECTION_IDS.forEach((id) => {
      document.getElementById(id)?.style.setProperty('--about-section-offset', sectionTop);
    });
  }, [headerH, barH]);

  const jumpBarTop = `${headerH}px`;
  const jumpBarTransform = showJump
    ? 'translateY(0)'
    : `translateY(-${headerH + barH + 260}px)`;
  const jumpBarEvents = showJump ? 'auto' : 'none';

  return (
    <div
      ref={jumpBarRef}
      data-jump-menu=""
      style={{
        position: 'fixed',
        top: jumpBarTop,
        left: 0,
        right: 0,
        zIndex: 55,
        background: 'rgba(255,255,255,0.97)',
        borderBottom: '1px solid #E6ECEA',
        boxShadow: '0 12px 30px -22px rgba(12,70,62,0.5)',
        transform: jumpBarTransform,
        transition: 'transform 0.28s ease',
        pointerEvents: jumpBarEvents as 'auto' | 'none',
      }}
    >
      <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '14px var(--page-pad)', display: 'flex', alignItems: 'center', gap: 18 }}>
        <span
          style={{
            flex: 'none',
            fontWeight: 600,
            fontSize: 16,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#7A8C87',
          }}
        >
          Jump to a section
        </span>
        <div className={styles.jumpLinks} style={{ flex: 1, minWidth: 0, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {aboutSections.map((section) => {
            const on = section.href === '#' + activeId;
            return (
              <a
                key={section.href}
                href={section.href}
                className={`mgButton ${styles.jumpLink}`}
                style={{
                  flex: 'none',
                  border: `1px solid ${on ? '#2FAFAF' : '#D2E8E3'}`,
                  background: on ? '#2FAFAF' : '#ffffff',
                  color: on ? '#ffffff' : '#1F3A34',
                  transition: 'background 0.25s ease, border-color 0.25s ease, color 0.25s ease',
                }}
              >
                {section.label}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
