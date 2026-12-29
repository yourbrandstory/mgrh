'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import SupportUsReveal from '@/components/SupportUsReveal';
import { centres, glance, support } from './data';
import { HOSPITAL_PHONE, HOSPITAL_TEL } from '../siteChromeShared';
import WhatsAppButton from '../WhatsAppButton';
import styles from './home.module.css';

const MAX_W = 1800;
const SUPPORT_CARD_BACKGROUNDS = ['#E8F6F3', '#FFF1EF', '#EAF7FB'];

const MOBILE_BREAKPOINT = 1023;

const FacilityCarousel = ({ includeMore = false }: { includeMore?: boolean }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const dragRef = useRef({ x: 0, scrollLeft: 0, active: false });
  const pausedUntilRef = useRef(0);

  const posRef = useRef(0);
  const movedRef = useRef(false);

  const setWidth = () => setRef.current?.offsetWidth ?? 0;

  const startAutoplay = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    const tick = () => {
      const el = viewportRef.current;
      const w = setWidth();
      if (el && w > 0 && !dragRef.current.active && Date.now() > pausedUntilRef.current) {
        posRef.current += 0.55;
        if (posRef.current >= w) posRef.current -= w;
        el.scrollLeft = posRef.current;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    startAutoplay();
    return () => cancelAnimationFrame(rafRef.current);
  }, [startAutoplay]);

  useEffect(() => {
    const el = viewportRef.current;
    const trackEl = trackRef.current;
    if (!el || !trackEl) return;

    trackEl.style.animation = 'none';

    // Keep the loop seamless when the user scrolls past either end of the first set.
    const wrap = () => {
      const w = setWidth();
      if (w <= 0) return;
      if (el.scrollLeft >= w) el.scrollLeft -= w;
      else if (el.scrollLeft <= 0 && dragRef.current.active) el.scrollLeft += w;
      posRef.current = el.scrollLeft;
    };

    const onDown = (e: MouseEvent | TouchEvent) => {
      dragRef.current.active = true;
      movedRef.current = false;
      pausedUntilRef.current = Date.now() + 4000;
      const clientX = ('touches' in e ? e.touches[0] : e).clientX;
      dragRef.current.x = clientX;
      dragRef.current.scrollLeft = el.scrollLeft;
    };
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragRef.current.active) return;
      const clientX = ('touches' in e ? e.touches[0] : e).clientX;
      const dx = clientX - dragRef.current.x;
      if (Math.abs(dx) > 5) movedRef.current = true;
      el.scrollLeft = dragRef.current.scrollLeft - dx;
      wrap();
      pausedUntilRef.current = Date.now() + 4000;
    };
    const onUp = () => {
      if (!dragRef.current.active) return;
      dragRef.current.active = false;
      pausedUntilRef.current = Date.now() + 4000;
      posRef.current = el.scrollLeft;
    };
    // A drag must not also open the card that was under the pointer.
    const onClick = (e: MouseEvent) => {
      if (movedRef.current) {
        e.preventDefault();
        e.stopPropagation();
        movedRef.current = false;
      }
    };
    const onWheel = (e: WheelEvent) => {
      // Horizontal trackpad/wheel scroll moves the carousel; vertical scroll
      // is left to the page.
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        el.scrollLeft += e.deltaX;
        if (el.scrollLeft <= 0) el.scrollLeft += setWidth();
        wrap();
        pausedUntilRef.current = Date.now() + 4000;
      }
    };
    const onDragStart = (e: Event) => e.preventDefault();

    el.addEventListener('mousedown', onDown as EventListener);
    el.addEventListener('touchstart', onDown as EventListener, { passive: true });
    window.addEventListener('mousemove', onMove as EventListener);
    el.addEventListener('touchmove', onMove as EventListener, { passive: true });
    window.addEventListener('mouseup', onUp);
    el.addEventListener('touchend', onUp);
    el.addEventListener('touchcancel', onUp);
    el.addEventListener('click', onClick, true);
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('dragstart', onDragStart);
    return () => {
      el.removeEventListener('mousedown', onDown as EventListener);
      el.removeEventListener('touchstart', onDown as EventListener);
      window.removeEventListener('mousemove', onMove as EventListener);
      el.removeEventListener('touchmove', onMove as EventListener);
      window.removeEventListener('mouseup', onUp);
      el.removeEventListener('touchend', onUp);
      el.removeEventListener('touchcancel', onUp);
      el.removeEventListener('click', onClick, true);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('dragstart', onDragStart);
    };
  }, []);

  const renderSet = (clone: boolean) => (
    <div
      className={styles.facilityMarqueeSet}
      ref={clone ? undefined : setRef}
      aria-hidden={clone ? true : undefined}
    >
      {centres.map((c) => (
        <Link
          key={c.name + (clone ? '-clone' : '')}
          href={`/facilities#${c.anchor}`}
          className={styles.facilityCard}
          style={{
            flex: 'none',
            width: 400,
            maxWidth: '82vw',
            display: 'block',
            padding: 0,
boxSizing: 'border-box',
            background: 'transparent',
            border: 'none',
            borderRadius: 16,
            overflow: 'clip',
            isolation: 'isolate',
            color: '#16413A',
            transition: 'transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease',
          }}
        >
<div
  role="img"
  aria-label={c.name}
  style={{
    position: 'relative',
    display: 'block',
    width: '100%',
    height: 280,
    margin: 0,
    padding: 0,
    border: 0,
    overflow: 'clip',
    borderRadius: '16px 16px 0 0',
    backgroundColor: '#0B8574',
  }}
>
  {/* The photo is drawn slightly larger than the box (6%) so any thin white
      border inside an uploaded image is cropped away and the picture always
      fills the top, left and right edges of the card. */}
  <div
    aria-hidden="true"
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: `url(${c.img})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      transform: 'scale(1.06)',
      transformOrigin: 'center',
    }}
  />
</div>
          <div style={{ background: '#ffffff', padding: '18px 24px 20px', position: 'relative' }}>
            <span style={{ fontWeight: 600, fontSize: 21, lineHeight: 1.26, color: '#0B4F45' }}>{c.name}</span>
          </div>
        </Link>
      ))}
      {includeMore && (
        <Link
          key="more-departments"
          href="/facilities"
          className={styles.facilityCard}
          style={{
            flex: 'none',
            width: 400,
            maxWidth: '82vw',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '24px 20px',
            boxSizing: 'border-box',
            background: '#ffffff',
            border: 'none',
            borderRadius: 16,
            overflow: 'hidden',
            color: '#16413A',
            minHeight: 320,
            gap: 12,
          }}
        >
          <span style={{ fontWeight: 600, fontSize: 23, lineHeight: 1.24, color: '#0B4F45', display: 'block', marginBottom: 6 }}>
            More Departments
          </span>
          <span style={{ fontSize: 17.5, lineHeight: 1.5, color: '#4E5F5A', display: 'block', maxWidth: 300 }}>
            Theatres, maternity, dental, diagnostics and the wards — all photographed.
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontSize: 19, fontWeight: 700, color: '#0A8E7B' }}>
            Read More
            <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="#0B6558" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M12 5.5l6.5 6.5L12 18.5" />
            </svg>
          </span>
        </Link>
      )}
    </div>
  );

  return (
    <div
      className={styles.facilityMarqueeViewport}
      ref={viewportRef}
      style={{ width: '100%', overflow: 'hidden', position: 'relative', cursor: 'grab', touchAction: 'pan-y', userSelect: 'none' }}
    >
      <div
        className={styles.facilityMarqueeTrack}
        ref={trackRef}
        style={{
          display: 'flex',
          alignItems: 'stretch',
          width: 'max-content',
        }}
      >
        {renderSet(false)}
        {renderSet(true)}
      </div>
    </div>
  );
};

export default function HomeView() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <div className={styles.page}>
      {/* ===== HERO ===== */}
      <section id="top" style={{ position: 'relative', overflow: 'hidden', background: '#EAF6F3' }}>
        <div className={styles.heroPhotoWrap} style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Image
            src="/images/home-hero-doctors.webp"
            width={1600}
            height={800}
            alt=""
            className={styles.heroPhoto}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '72% 64%', display: 'block' }}
          
            priority/>
        </div>
        <div
          className={styles.heroGradient}
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(96deg, rgba(240,249,247,0.94) 0%, rgba(240,249,247,0.88) 40%, rgba(240,249,247,0.5) 52%, rgba(240,249,247,0) 64%)',
          }}
        />
        <div
          className={styles.heroCurve}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: -2,
            height: 190,
            background: '#ffffff',
            borderTopLeftRadius: '100% 190px',
            borderTopRightRadius: 0,
            transform: 'scaleX(1.06)',
            transformOrigin: 'left bottom',
          }}
        />

        <div className={styles.heroInner} style={{ position: 'relative', zIndex: 3, maxWidth: MAX_W, margin: '0 auto', padding: '74px var(--page-pad) 118px' }}>
          <div className={styles.heroText} style={{ maxWidth: 'min(46%, 680px)' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                fontSize: 16.5,
                letterSpacing: '0.14em',
                fontWeight: 500,
                textTransform: 'uppercase',
                color: '#5A6A66',
                marginBottom: 26,
              }}
              className="mgLoad1"
            >
              <span>MGRH</span>
              <span style={{ opacity: 0.5 }}>/</span>
              <span style={{ color: '#5A6A66' }}>Mahabaleshwar</span>
            </div>
            <h1
              className="siteBannerTitle mgLoad2"
              style={{
                fontWeight: 500,
                fontSize: 'clamp(44px, 4.6vw, 74px)',
                lineHeight: 0.98,
                margin: '0 0 26px',
                color: '#0B4F45',
                letterSpacing: '-0.035em',
                textWrap: 'balance',
              }}
            >
              Quality healthcare, provided free of charge.
            </h1>
            <p className={`mgLoad3 ${styles.heroParagraph}`} style={{ fontSize: 'clamp(18px, 1.5vw, 24px)', lineHeight: 1.5, color: '#45605A', margin: '0 0 40px' }}>
              Comprehensive healthcare for the local and rural population and tourists, with consultations, diagnostic
              tests, medication and hospital stay provided free of charge under one roof.
            </p>
            <div className={`mgLoad4 ${styles.heroActions}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <Link
                href="/facilities"
                className={`mgButton ${styles.heroPrimary}`}
                style={{ background: '#0A8E7B', color: '#ffffff' }}
              >
                Our departments
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h13M12 5.5l6.5 6.5L12 18.5" />
                </svg>
              </Link>
              <Link
                href="/doctors"
                className={`mgButton ${styles.heroSecondary}`}
                style={{ border: '1px solid #9FD0C7', background: 'rgba(255,255,255,0.7)', color: '#0B5F55' }}
              >
                Find a doctor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT THE HOSPITAL ===== */}
      <section
        data-sec="0"
        style={{ maxWidth: MAX_W, margin: '0 auto', padding: '20px var(--page-pad) 0' }}
      >
        <div
          className={styles.aboutGrid}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(430px, 100%), 1fr))', gap: 62, alignItems: 'start' }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#0B7F73', marginBottom: 16 }}>
              About the hospital
            </div>
            <h2
              style={{
                fontWeight: 600,
                fontSize: 42,
                lineHeight: 1.08,
                letterSpacing: '-0.028em',
                color: '#0B4F45',
                margin: '0 0 22px',
                maxWidth: 720,
                textWrap: 'balance',
              }}
            >
              A legacy of healthcare since 1914.
            </h2>
            <p style={{ margin: '0 0 30px', fontSize: 21, lineHeight: 1.62, color: '#45605A', maxWidth: 740 }}>
              Morarji Gokuldas Rural Hospital is situated amidst the lush green landscape of Mahabaleshwar in Satara District,
              Maharashtra. The hospital building was generously donated by Shri Morarji Gokuldas in 1914 and has been serving
              the people of Mahabaleshwar and the surrounding villages ever since.
            </p>
            <Link
              href="/about#who"
              className={`mgButton ${styles.readHistory}`}
              style={{ background: '#0A8E7B', color: '#ffffff' }}
            >
              Read More
              <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h13M12 5.5l6.5 6.5L12 18.5" />
              </svg>
            </Link>

            <div
              style={{
                marginTop: 42,
                background: '#E8F6F3',
                border: '1px solid #BEE3DB',
                borderRadius: 16,
                padding: '28px 30px',
                maxWidth: 760,
              }}
            >
              <div style={{ fontSize: 15.5, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0B6558', marginBottom: 12 }}>
                Our promise
              </div>
              <p className="mgKeepParagraph" style={{ margin: 0, fontWeight: 500, fontSize: 22, lineHeight: 1.46, color: '#0B4F45' }}>
                Consultation, diagnostic tests, medication and hospital stay — all provided free of charge, under one roof.
              </p>
            </div>
          </div>

          <div>
            <div style={{ position: 'relative', maxWidth: 760 }}>
              <div style={{ borderTop: '4px solid #E1332A', overflow: 'hidden', background: '#EEF3F1', aspectRatio: '4 / 3' }}>
                <Image
                  src="/images/contact-building.webp"
                  width={693}
                  height={484}
                  alt="The hospital building on Medha Road"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                
            loading="lazy"/>
              </div>
              <div
                className={styles.statBadge}
                style={{
                  position: 'absolute',
                  right: -14,
                  bottom: -30,
                  background: '#ffffff',
                  border: '1px solid #DCEBE7',
                  borderRadius: 16,
                  padding: '22px 26px',
                  boxShadow: '0 26px 52px -36px rgba(6,80,68,0.5)',
                  maxWidth: 300,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 34, lineHeight: 1, letterSpacing: '-0.026em', color: '#0B4F45', marginBottom: 7 }}>
                  112 years
                </div>
                <div style={{ fontSize: 17.5, lineHeight: 1.48, color: '#4E5F5A' }}>of healthcare in Mahabaleshwar</div>
              </div>
            </div>
            <div style={{ margin: '46px 2px 0', fontSize: 17, color: '#5A6A66', maxWidth: 760 }}>
              The hospital on Mahabaleshwar - Medha Road
            </div>
          </div>
        </div>
      </section>

      {/* ===== NUMBERS BAND ===== */}
      <section
        data-sec="numbers"
        style={{
          position: 'relative',
          overflow: 'hidden',
          marginTop: 58,
          background: '#0B8574',
          boxShadow: 'inset 0 26px 52px -32px rgba(3,42,36,0.9), inset 0 -26px 52px -32px rgba(3,42,36,0.75)',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: "url('/images/contact-aerial.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.18,
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(900px 260px at 12% 0%, rgba(255,255,255,0.16), transparent 70%), linear-gradient(100deg, rgba(7,102,88,0.96) 0%, rgba(9,124,108,0.9) 46%, rgba(14,148,142,0.78) 78%, rgba(24,168,178,0.66) 100%)',
          }}
        />
        <div data-mg-numbers style={{ position: 'relative', zIndex: 2, maxWidth: MAX_W, margin: '0 auto', padding: '36px var(--page-pad)' }}>
          <div className={styles.glanceGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 0 }}>
            {glance.map((g, i) => {
              const isFree = i === glance.length - 1;
              return (
                <div
                  key={g.label}
                  className={isFree ? styles.freeStat : styles.statCard}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 14,
                    minWidth: 0,
                    padding: '12px 18px',
                    borderLeft: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.34)',
                    background: 'transparent',
                    boxShadow: 'none',
                  }}
                >
                  <span style={{ fontWeight: isFree ? 800 : 700, fontSize: 42, lineHeight: 1, letterSpacing: '-0.03em', color: '#ffffff', whiteSpace: 'nowrap' }}>
                    {g.value}
                  </span>
                  <span style={{ fontSize: 16.5, lineHeight: 1.35, color: '#FFFFFF' }}>{g.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== EMERGENCY + REACH ===== */}
      <section
        data-sec="2"
        style={{ maxWidth: MAX_W, margin: '0 auto', padding: '80px var(--page-pad) 0' }}
      >
        <div
          className={styles.reachGrid}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(430px, 100%), 1fr))', gap: 24, alignItems: 'stretch' }}
        >
          <div className={styles.infoCard} style={{ background: '#FDF1F0', border: '1px solid #F6D8D5', borderRadius: 18, padding: '42px 44px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 16,
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#9E2018',
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: '#E1332A',
                  animation: 'mgBlinkHome 1.5s ease-in-out infinite',
                }}
              />
              Emergency &amp; casualty
            </div>
            <h3
              style={{
                fontWeight: 600,
                fontSize: 35,
                lineHeight: 1.12,
                letterSpacing: '-0.024em',
                color: '#9E2018',
                margin: '0 0 16px',
              }}
            >
              Emergency and Casualty Care.
            </h3>
            <p style={{ margin: '0 0 30px', fontSize: 20, lineHeight: 1.6, color: '#7C4741', maxWidth: 620 }}>
              The Emergency and Casualty department provides essential facilities for effective and timely care. The hospital
              provides emergency care, intensive care and modern operation theatre facilities.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
              <a
                href={HOSPITAL_TEL}
                className={`mgButton ${styles.emergencyCall} notranslate`}
                style={{ background: '#E1332A', color: '#fff' }}
              >
                {HOSPITAL_PHONE}
              </a>
              <WhatsAppButton />
            </div>
          </div>
          <div className={styles.infoCard} style={{ background: '#ffffff', border: '1px solid #DCEBE7', borderRadius: 18, padding: '42px 44px' }}>
            <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0B7F73', marginBottom: 16 }}>
              Reach the hospital
            </div>
            <h3
              style={{
                fontWeight: 600,
                fontSize: 35,
                lineHeight: 1.12,
                letterSpacing: '-0.024em',
                color: '#12564C',
                margin: '0 0 22px',
              }}
            >
              Located on Mahabaleshwar-Medha Road.
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', marginBottom: 28 }}>
              {[
                { label: 'Address', value: 'Mahabaleshwar - Medha Road, District - Satara – 412 806, Maharashtra' },
                { label: 'Telephone', value: HOSPITAL_PHONE },
                { label: 'Email', value: 'info@mgrh-mahabaleshwar.org' },
                { label: 'OPD Timings', value: '9 a.m. to 1 p.m. and 4 p.m. to 6 p.m.' },
              ].map((r) => (
                <div
                  key={r.label}
                  className={styles.reachRow}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 140px) 1fr',
                    gap: 20,
                    alignItems: 'baseline',
                    padding: '13px 0',
                    borderBottom: '1px solid #EEF3F1',
                  }}
                >
                  <span style={{ fontSize: 15.5, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0B7F73' }}>
                    {r.label}
                  </span>
                  <span
                    className={r.label === 'Telephone' || r.label === 'Email' ? 'notranslate' : undefined}
                    style={{ fontSize: 19.5, lineHeight: 1.5, color: '#23423B' }}
                  >
                    {r.value}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
              <a href={HOSPITAL_TEL} className={`mgButton ${styles.reachPhone} notranslate`} style={{ background: '#0A8E7B', color: '#ffffff' }}>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a1 1 0 0 1-1 1A16 16 0 0 1 3 5a1 1 0 0 1 1-1Z" />
                </svg>
                {HOSPITAL_PHONE}
              </a>
              <WhatsAppButton />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FACILITIES ===== */}
      <section
        data-sec="1"
        style={{
          marginTop: 82,
          background: '#0B8574',
          borderTop: '1px solid rgba(255,255,255,0.18)',
          borderBottom: '1px solid rgba(255,255,255,0.18)',
          padding: '68px 0 76px',
        }}
      >
        <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '0 var(--page-pad)' }}>
          <div className={styles.facilityEyebrow}>A complete range of medical services</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 14, flexWrap: 'wrap' }}>
            <span style={{ width: 30, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.88)', flex: 'none' }} />
            <h2 style={{ fontWeight: 500, fontSize: 36, margin: 0, color: '#ffffff' }}>
              Our <span style={{ fontWeight: 700 }}>Facilities</span>
            </h2>
          </div>
          <p className="mgOnDarkBody" style={{ margin: '0 0 34px', maxWidth: 900 }}>
            The hospital provides OPD, Emergency and Casualty, ICU, operation theatres, diagnostics, maternity care, wards,
            pharmacy and other essential facilities on one campus.
          </p>

          <div className={styles.facilityMarqueeLayout}>
            <FacilityCarousel includeMore={isMobile} />
            {!isMobile && (
              <Link
                href="/facilities"
                className={styles.facilityMore}
                style={{
                  width: 300,
                  maxWidth: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 18,
                  background: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.38)',
                  borderRadius: 16,
                  padding: '40px 32px',
                  color: '#0B4F45',
                  boxSizing: 'border-box',
                }}
              >
                <span style={{ fontWeight: 600, fontSize: 23, lineHeight: 1.24 }}>More Departments</span>
                <span style={{ fontSize: 17.5, lineHeight: 1.5, color: '#4E5F5A' }}>
                  Theatres, maternity, dental, diagnostics and the wards — all photographed.
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontSize: 19, fontWeight: 700, color: '#0A8E7B' }}>
                  Read More
                  <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="#0B6558" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h13M12 5.5l6.5 6.5L12 18.5" />
                  </svg>
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ===== SUPPORT US ===== */}
      <SupportUsReveal dataSec="support" className={styles.supportSection}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '0 var(--page-pad)' }}>
          <div className={styles.supportEyebrow}>
  Your support can help us care for more lives
</div>
          <div className={styles.supportHeading}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <span style={{ width: 30, height: 4, borderRadius: 2, background: '#0A8E7B', flex: 'none' }} />
              <h2 data-support-heading style={{ fontWeight: 500, fontSize: 34, margin: 0, color: '#1F3A34' }}>
                Support <span style={{ fontWeight: 700 }}>us</span>
              </h2>

            </div>
          </div>
          <p className={styles.supportIntro} style={{ margin: '0 0 32px', fontSize: 21, lineHeight: 1.6, color: '#45605A', maxWidth: 1000 }}>
            You can support the hospital through donations, volunteering and essential equipment.
          </p>
          <div className={styles.supportGrid}>
            {support.map((sp, i) => (
              <div key={sp.title} className={styles.supportCardWrap}>
                <Link
                  href="/support"
                  className={styles.supportCard}
                  data-support-card
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    boxSizing: 'border-box',
                    background: SUPPORT_CARD_BACKGROUNDS[i % SUPPORT_CARD_BACKGROUNDS.length],
                    border: '1px solid rgba(6,80,68,0.08)',
                    borderLeft: `6px solid ${sp.accent}`,
                    borderRadius: 16,
                    padding: '30px 32px 32px',
                    color: '#16413A',
                    animationDelay: `${(i + 1) * 150}ms`,
                  }}
                >
                  <h3 style={{ fontWeight: 600, fontSize: 24, lineHeight: 1.22, margin: '0 0 10px', color: '#0B4F45' }}>{sp.title}</h3>
                  <p style={{ margin: '0 0 18px', fontSize: 18.5, lineHeight: 1.56, color: '#4E5F5A' }}>{sp.desc}</p>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontSize: 18, fontWeight: 700, color: '#0B6558', marginTop: 'auto' }}>
                    {sp.cta}
                    <svg data-support-icon width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="#0B6558" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h13M12 5.5l6.5 6.5L12 18.5" />
                    </svg>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </SupportUsReveal>
    </div>
  );
}