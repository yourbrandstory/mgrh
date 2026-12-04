'use client';

import { useEffect, useRef, useState } from 'react';
import { historyItems, historyPills } from './data';
import styles from './about.module.css';

const MAX_W = 1800;

export default function AboutTimeline() {
  const [headerH, setHeaderH] = useState(101);
  const [barH, setBarH] = useState(96);
  const [tl, setTl] = useState({ p: 0, shift: 0, vh: 900, viewH: 520 });

  const tlOuterRef = useRef<HTMLDivElement>(null);
  const tlViewRef = useRef<HTMLDivElement>(null);
  const tlTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = document.querySelector('header') as HTMLElement | null;
    const bar = document.querySelector('[data-jump-menu]') as HTMLElement | null;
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
    return () => {
      ro?.disconnect();
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const outer = tlOuterRef.current;
        const view = tlViewRef.current;
        const track = tlTrackRef.current;
        if (!outer || !view || !track) return;
        const vh = window.innerHeight || 900;
        const top = headerH + barH;
        const shift = Math.max(0, track.scrollWidth - view.clientWidth);
        const viewH = view.clientHeight;
        const total = outer.offsetHeight - (vh - top);
        const rect = outer.getBoundingClientRect();
        const p = total > 0 ? Math.min(1, Math.max(0, (top - rect.top) / total)) : 0;
        setTl((prev) =>
          Math.abs(p - prev.p) > 0.001 || shift !== prev.shift || vh !== prev.vh || viewH !== prev.viewH
            ? { p, shift, vh, viewH }
            : prev,
        );
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const timer = setTimeout(update, 80);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      clearTimeout(timer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [headerH, barH]);

  const roomy = (tl.viewH || 0) >= 520;
  const current = Math.round(tl.p * (historyItems.length - 1));
  const tlHeight = `${Math.round(tl.shift) + (tl.vh || 900)}px`;
  const tlStickyTop = `${headerH + barH}px`;
  const tlStickyH = `calc(100vh - ${headerH + barH}px)`;
  const tlImgH = `${Math.max(0, Math.min(150, (tl.viewH || 520) - 250))}px`;
  const tlTransform = `translate3d(${(-tl.p * tl.shift).toFixed(1)}px, 0, 0)`;
  const tlPct = `${Math.max(3, Math.round(tl.p * 100))}%`;
  const tlPctLabel = `${Math.round(tl.p * 100)}%`;

  return (
    <>
      <div ref={tlOuterRef} className={styles.tlOuter} style={{ position: 'relative', height: tlHeight }}>
        <div
          style={{
            position: 'sticky',
            top: tlStickyTop,
            height: tlStickyH,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              maxWidth: MAX_W,
              width: '100%',
              margin: '0 auto',
              padding: '14px var(--page-pad) 0',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ fontSize: 17, color: '#5A6A66' }}>Scroll down to explore our timeline</div>
            <div style={{ flex: '0 1 700px', minWidth: 240, height: 8, borderRadius: 999, background: '#E1EEEA', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: tlPct,
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #06A88C, #45B8CC)',
                }}
              />
            </div>
            <div style={{ fontSize: 17, color: '#5A6A66', minWidth: 110, textAlign: 'left' }}>{tlPctLabel} explored</div>
          </div>
          <div ref={tlViewRef} style={{ position: 'relative', flex: 1, minHeight: 0, overflow: 'hidden' }}>
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: '50%',
                height: 4,
                marginTop: -2,
                background: 'linear-gradient(90deg, #BFE3DB, #0A8E7B 40%, #45B8CC)',
              }}
            />
            <div
              ref={tlTrackRef}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                display: 'flex',
                alignItems: 'center',
                gap: 36,
                padding: '0 8vw',
                transform: tlTransform,
                willChange: 'transform',
              }}
            >
              {historyItems.map((item, i) => {
                const lift = current === i ? 'translateY(-8px) scale(1.02)' : 'none';
                // Long entries get a wider card and a shorter photo so the full text always fits.
                const long = item.text.length > 140;
                const cardImgH = long
                  ? `${Math.max(0, Math.min(120, (tl.viewH || 520) - 340))}px`
                  : tlImgH;
                return (
                  <div
                    key={item.year}
                    style={{
                      flex: 'none',
                      width: long ? 440 : 360,
                      overflow: 'hidden',
                      alignSelf: 'center',
                      margin: roomy ? (i % 2 === 0 ? '20px 0 0' : '0 0 20px') : '0',
                      background: '#ffffff',
                      border: '1px solid #E6ECEA',
                      borderRadius: 18,
                      padding: '20px 22px 22px',
                      boxShadow: '0 28px 56px -40px rgba(6,80,68,0.5)',
                      transform: lift,
                      transition: 'transform 0.5s cubic-bezier(0.22,0.85,0.28,1), box-shadow 0.5s ease',
                    }}
                  >
                    {item.img ? (
                      <div
                        style={{
                          borderRadius: 14,
                          backgroundColor: '#EEF3F1',
                          height: cardImgH,
                          backgroundImage: `url("${item.img}")`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          marginBottom: 14,
                        }}
                        role="img"
                        aria-label={item.caption}
                      />
                    ) : null}
                    <span
                      style={{
                        display: 'inline-block',
                        background: '#0A8E7B',
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: 16,
                        padding: '5px 13px',
                        borderRadius: 999,
                        marginBottom: 10,
                      }}
                    >
                      {item.year}
                    </span>
                    <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: '#3C534D' }}>{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '0 var(--page-pad)' }}>
        <div style={{ height: 0 }} />
      </div>
      <div className={styles.tlMobile} style={{ maxWidth: MAX_W, margin: '0 auto', padding: '12px var(--page-pad) 0' }}>
        {historyItems.map((item, i) => (
          <div key={`m-${item.year}`} className={styles.tlMobileItem}>
            <span className={styles.tlMobileDot} style={{ background: historyPills[i % historyPills.length] }} />
            <div className={styles.tlMobileCard}>
              {item.img ? (
                <div
                  style={{
                    borderRadius: 12,
                    backgroundColor: '#EEF3F1',
                    backgroundImage: `url("${item.img}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    aspectRatio: '16 / 9',
                    marginBottom: 12,
                  }}
                  role="img"
                  aria-label={item.caption}
                />
              ) : null}
              <span
                style={{
                  display: 'inline-block',
                  background: '#0A8E7B',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: 15,
                  padding: '4px 12px',
                  borderRadius: 999,
                  marginBottom: 8,
                }}
              >
                {item.year}
              </span>
              <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.55, color: '#3C534D' }}>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
