'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './facilities.module.css';

export type FacilitiesJump = { id: string; label: string; soon: boolean };

const MAX_W = 1800;

export default function FacilitiesJumpBar({ jumps }: { jumps: FacilitiesJump[] }) {
  const [headerH, setHeaderH] = useState(101);
  const [barH, setBarH] = useState(96);
  const [activeId, setActiveId] = useState('');
  const jumpBarRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const anchorCorrected = useRef(false);

  const sectionIds = jumps.map((jump) => jump.id);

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
      const hh = Math.round(header?.getBoundingClientRect().height || headerH);
      const bh = Math.ceil(bar?.getBoundingClientRect().height || barH);
      const line = hh + bh + 14;
      let active = sectionIds[0] || '';
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      });
      setActiveId((prev) => (active !== prev ? active : prev));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      ro?.disconnect();
    };
  }, []);

  // Direct hash loads happen before the jump bar has been measured; re-seat once.
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!sectionIds.includes(id)) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const offset = headerH + barH + 14;
      const current = el.getBoundingClientRect().top;
      if (anchorCorrected.current || Math.abs(current - offset) <= 4) return;
      window.scrollTo({ top: current + window.scrollY - offset, behavior: 'instant' });
      anchorCorrected.current = true;
    }, 80);
    return () => window.clearTimeout(timer);
  }, [headerH, barH]); // eslint-disable-line react-hooks/exhaustive-deps

  // The anchor offset is shared with server-rendered sections, so write it to the page root.
  useEffect(() => {
    const page = jumpBarRef.current?.closest('[data-facilities-page]') as HTMLElement | null;
    page?.style.setProperty('--facilities-anchor-offset', `${headerH + barH + 14}px`);
  }, [headerH, barH]);

  // Keep the active pill in view: scroll the pill row sideways (never the page).
  useEffect(() => {
    const row = pillsRef.current;
    if (!row || !activeId) return;
    const pill = row.querySelector<HTMLElement>(`[data-jump="${activeId}"]`);
    if (!pill) return;
    const first = sectionIds[0] === activeId;
    const target = first ? 0 : pill.offsetLeft - (row.clientWidth - pill.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }, [activeId]); // eslint-disable-line react-hooks/exhaustive-deps

  const jumpBarTop = `${headerH}px`;

  return (
    <div
      ref={jumpBarRef}
      className={styles.jumpBar}
      style={{
        position: 'sticky',
        top: jumpBarTop,
        zIndex: 55,
        boxShadow: '0 12px 30px -22px rgba(12,70,62,0.5)',
      }}
    >
      <div style={{ background: 'rgba(255,255,255,0.98)', borderBottom: '1px solid #E6ECEA' }}>
        <div
          style={{
            maxWidth: MAX_W,
            margin: '0 auto',
            padding: '11px var(--page-pad)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <span
            style={{
              flex: 'none',
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#7A8C87',
            }}
          >
            Jump to a section
          </span>
          <div
            ref={pillsRef}
            style={{
              position: 'relative',
              flex: 1,
              minWidth: 0,
              display: 'flex',
              gap: 8,
              overflowX: 'auto',
              scrollbarWidth: 'none',
            }}
          >
            {jumps.map((j) => {
              const on = j.id === activeId;
              return (
                <a
                  key={j.id}
                  data-jump={j.id}
                  href={`#${j.id}`}
                  className={`mgButton ${styles.jumpLink}`}
                  style={{
                    flex: 'none',
                    border: `1px solid ${on ? '#0A8E7B' : j.soon ? '#F2C9C5' : '#D2E8E3'}`,
                    background: on ? '#0A8E7B' : j.soon ? '#FFF7F6' : 'transparent',
                    color: on ? '#ffffff' : j.soon ? '#9E2018' : '#1F3A34',
                    fontWeight: on ? 700 : undefined,
                    transition: 'background 0.25s ease, border-color 0.25s ease, color 0.25s ease',
                  }}
                >
                  {j.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
