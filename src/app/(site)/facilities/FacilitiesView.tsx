'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { fallbackGroups, type FacilityGroup, type FacilityShot } from './data';
import styles from './facilities.module.css';

const MAX_W = 1800;
const COMING_SOON = [
  { id: 'dialysis', name: 'Dialysis' },
  { id: 'ophthalmology', name: 'Ophthalmology' },
];

function PlaceholderTile({ label }: { label: string }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(127,127,127,0.08)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        textAlign: 'center',
        padding: 12,
        font: '13px/1.3 system-ui, -apple-system, sans-serif',
      }}
    >
      <svg
        width={28}
        height={28}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ opacity: 0.45 }}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      <div className={styles.placeholderLabel} data-label={label} aria-hidden="true" />
    </div>
  );
}

function SlotRing() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        border: '1.5px dashed currentColor',
        opacity: 0.35,
      }}
    />
  );
}

function ShotImage({ shot, clone, marquee }: { shot: FacilityShot; clone: boolean; marquee: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (load) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [load]);

  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0 }}>
      {load ? (
        <Image
          src={shot.src}
          alt={clone ? '' : shot.label}
          fill
          sizes={clone || marquee ? '(max-width: 767px) 82vw, 450px' : '(max-width: 1023px) calc(100vw - 32px), 320px'}
          className={styles.shotImage}
          loading="lazy"
          decoding="async"
        />
      ) : null}
    </div>
  );
}

function ShotCarousel({ shots, slot }: { shots: FacilityShot[]; slot: string }) {
  const visibleShots = slot === 'p-additional' ? shots.filter((shot) => shot.src) : shots;
  if (!visibleShots.length) return null;

  const hasMany = visibleShots.length > 3;
  const stripShots = visibleShots.slice(0, 4);
  const frame = (shot: FacilityShot, clone: boolean) => (
    <div
      key={`${shot.id}-${clone ? 'clone' : 'main'}`}
      className={styles.shotFrame}
      style={{ '--shot-width': shot.width } as CSSProperties}
      aria-hidden={clone ? true : undefined}
    >
      {shot.src ? (
        <ShotImage shot={shot} clone={clone} marquee={hasMany} />
      ) : (
        <div className={styles.shotPlaceholder}>
          <PlaceholderTile label={shot.label} />
          {clone ? null : <SlotRing />}
        </div>
      )}
    </div>
  );

  return (
    <div className={`${styles.shotSetWrap} ${hasMany ? styles.hasMany : ''}`}>
      <div className={styles.shotGrid}>{visibleShots.slice(0, 3).map((shot) => frame(shot, false))}</div>
      <div className={styles.shotMarquee}>
        <div className={styles.shotTrack}>
          <div className={styles.shotSet}>{stripShots.map((shot) => frame(shot, false))}</div>
          <div className={styles.shotSet} aria-hidden="true">{stripShots.map((shot) => frame(shot, true))}</div>
        </div>
      </div>
    </div>
  );
}

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function GroupSection({ group }: { group: FacilityGroup }) {
  return (
    <section id={group.id} data-sec={group.id} className={styles.anchorSection} style={{ background: group.bg }}>
      <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '46px var(--page-pad) 50px' }}>
        <div
          className={styles.groupBand}
          style={{
            background: group.bandBg,
            borderLeft: '6px solid #06A88C',
            borderRadius: 14,
            padding: '24px 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 26,
            marginBottom: 34,
            flexWrap: 'wrap',
          }}
        >
          <h2 style={{ fontWeight: 600, fontSize: 27, margin: 0, color: '#12564C' }}>{group.title}</h2>
          <p style={{ margin: 0, fontSize: 18, color: '#4E5F5A', maxWidth: 560 }}>{group.blurb}</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 50 }}>
          {group.items.map((f) => (
            <div
              key={f.slot}
              data-equal-row
              className={styles.itemGrid}
              style={{ display: 'grid', gridTemplateColumns: '420px 1fr', gap: 46, alignItems: 'start' }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: 14,
                    marginBottom: 10,
                  }}
                >
                  <h3 style={{ fontWeight: 600, fontSize: 24, margin: 0, color: '#1F3A34', lineHeight: 1.26 }}>
                    {f.name}
                  </h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {f.paras.map((para, i) => (
                    <p key={i} style={{ margin: 0, fontSize: 18, lineHeight: 1.62, color: '#4E5F5A' }}>
                      {para}
                    </p>
                  ))}
                </div>
              </div>
              <div
                className={styles.shotsRow}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  paddingBottom: 4,
                  alignItems: 'flex-start',
                }}
              >
                <ShotCarousel shots={f.shots} slot={f.slot} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 34 }}>
          <button
            type="button"
            onClick={toTop}
            className={styles.toTop}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#ffffff',
              border: '1px solid #CBE6DF',
              color: '#0A5F52',
              fontFamily: 'inherit',
              fontWeight: 600,
              fontSize: 16,
              padding: '10px 18px',
              borderRadius: '999px',
              cursor: 'pointer',
              transition: 'background 0.25s ease, border-color 0.25s ease',
            }}
          >
            <svg
              width={15}
              height={15}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0A5F52"
              strokeWidth={2.3}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5.5M5.5 12 12 5.5 18.5 12" />
            </svg>
            Back to top
          </button>
        </div>
      </div>
    </section>
  );
}

export default function FacilitiesView({
  groupsTop,
  groupsBottom,
}: {
  groupsTop: FacilityGroup[];
  groupsBottom: FacilityGroup[];
}) {
  const [headerH, setHeaderH] = useState(101);
  const [barH, setBarH] = useState(96);
  const [activeId, setActiveId] = useState('');
  const [launchOpen, setLaunchOpen] = useState(false);
  const jumpBarRef = useRef<HTMLDivElement>(null);
  const anchorCorrected = useRef(false);

  const allGroups = [...groupsTop, ...groupsBottom];
  const jumps = [
    ...allGroups.map((g) => ({ id: g.id, label: g.title, soon: false })),
    ...COMING_SOON.map((s) => ({ id: s.id, label: `${s.name} · Coming Soon`, soon: true })),
  ];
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

  useEffect(() => {
    let timer = 0;
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setLaunchOpen(true), 1500);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', schedule);
    };
  }, []);

  useEffect(() => {
    if (!launchOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLaunchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [launchOpen]);

  const jumpBarTop = `${headerH}px`;
  const pageStyle = {
    '--facilities-anchor-offset': `${headerH + barH + 14}px`,
  } as CSSProperties;

  return (
    <div className={styles.page} style={pageStyle}>
      {/* ===== HERO ===== */}
      <section data-sec="hero" className="sitePageBanner" style={{ position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            background: 'linear-gradient(122deg, #04A08A 0%, #0A9EA2 52%, #45B8CC 100%)',
          }}
        />
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, overflow: 'hidden' }}>
          <Image
            src="/images/facilities-hero.webp"
            width={1199}
            height={856}
            alt=""
            sizes="100vw"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 55%',
              display: 'block',
            }}
            preload/>
        </div>
        <div
          className="siteBannerOverlay"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            pointerEvents: 'none',
            background:
              'linear-gradient(90deg, rgba(3,96,84,0.92) 0%, rgba(4,104,94,0.82) 36%, rgba(10,140,140,0.45) 62%, rgba(43,178,196,0.12) 100%)',
          }}
        />
        <div data-banner-inner className={styles.heroInner} style={{ position: 'relative', zIndex: 3, maxWidth: MAX_W, margin: '0 auto', padding: '0 var(--page-pad)' }}>
          <div className="siteBannerKicker" style={{ display: 'flex', alignItems: 'center', gap: 9, letterSpacing: '0.12em', fontWeight: 500, textTransform: 'uppercase', color: 'rgba(255,255,255,0.74)', marginBottom: 12, flexWrap: 'wrap' }}>
            <span style={{ cursor: 'pointer' }}>Home</span>
            <span style={{ opacity: 0.5 }}>/</span>
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>Our Facilities</span>
          </div>
          <div className="siteBannerKicker" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.28)', color: '#EAF7F4', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '7px 15px', borderRadius: '999px' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C7EDE6' }} />
            Complete Healthcare Under One Roof
          </div>
          <div style={{ maxWidth: 760 }}>
            <h1 className="siteBannerTitle" style={{ margin: '0 0 12px', color: '#ffffff' }}>
              Our Facilities
            </h1>
            <p className="siteBannerTagline">
              Departments covering emergency care, surgery, diagnostics, maternity and inpatient wards all under one roof,
              and all provided free of charge.
            </p>
          </div>
        </div>
      </section>

      {/* ===== STICKY JUMP MENU (directly after the banner) ===== */}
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
              style={{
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

      {/* ===== DEPARTMENT SECTIONS (first half) ===== */}
      {groupsTop.map((g) => (
        <GroupSection key={g.id} group={g} />
      ))}

      {/* ===== BREAKER: NOT SURE WHICH DEPARTMENT ===== */}
      <section data-sec="breaker" style={{ background: 'linear-gradient(122deg, #0A8E7B 0%, #0C9497 55%, #38ADBE 100%)' }}>
        <div
          style={{
            maxWidth: MAX_W,
            margin: '0 auto',
            padding: '54px var(--page-pad)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 34,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ maxWidth: 760 }}>
            <h3 style={{ fontWeight: 600, fontSize: 27, margin: '0 0 10px', color: '#ffffff' }}>
              Not sure which department you need?
            </h3>
            <p className="mgOnDarkBody" style={{ margin: 0 }}>
              Visit the OPD counter when you arrive. Our staff will direct you to the right department, explain any
              tests the doctor orders, and share details of government health care schemes you may be eligible for.
            </p>
          </div>
          <a
            href="tel:+919822737195"
            className={`mgButton ${styles.callBtn}`}
            style={{ background: '#ffffff', color: '#0B6558' }}
          >
            +91 98227 37195
          </a>
        </div>
      </section>

      {/* ===== DEPARTMENT SECTIONS (second half) ===== */}
      {groupsBottom.map((g, i) => (
        <GroupSection
          key={g.id}
          group={i === groupsBottom.length - 1 ? { ...g, bg: '#F7FBFA' } : g}
        />
      ))}

      {/* ===== COMING SOON DEPARTMENTS ===== */}
      {COMING_SOON.map((s) => (
        <section
          key={s.id}
          id={s.id}
          data-sec={s.id}
          className={styles.anchorSection}
          style={{ background: '#F7FBFA', borderTop: '1px solid #E6EFEC' }}
        >
          <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '42px var(--page-pad) 48px' }}>
            <div className={styles.comingBadge}>Coming Soon</div>
            <h2 style={{ fontWeight: 600, fontSize: 27, margin: '10px 0 8px', color: '#12564C' }}>{s.name}</h2>
            <p style={{ margin: 0, fontSize: 18, color: '#4E5F5A', maxWidth: 680 }}>
              We are expanding our care for you. {s.name} will join our facilities soon.
            </p>
          </div>
        </section>
      ))}

      {/* ===== OPENING SOON ANNOUNCEMENT ===== */}
      {launchOpen ? (
        <div className={styles.launchNotice}>
          <div className={styles.launchCard} role="status" aria-labelledby="facilities-launch-title">
            <button
              type="button"
              onClick={() => setLaunchOpen(false)}
              aria-label="Close announcement"
              className={styles.launchClose}
            >
              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
            <div className={styles.launchBadge}>New departments</div>
            <h2 id="facilities-launch-title" className={styles.launchTitle}>
              Two New Departments Opening Soon
            </h2>
            <p className={styles.launchBody}>
              Dialysis and Ophthalmology are coming soon.
            </p>
            <button type="button" onClick={() => setLaunchOpen(false)} className={`mgButton ${styles.launchButton}`}>
              Got it
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
