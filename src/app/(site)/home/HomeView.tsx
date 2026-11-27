'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { centres, glance, support } from './data';
import styles from './home.module.css';

const MAX_W = 1800;
const SUPPORT_CARD_BACKGROUNDS = ['#E8F6F3', '#FFF1EF', '#EAF7FB'];

export default function HomeView() {
  const refs = useRef<Array<HTMLElement | null>>([]);
  const supportRef = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState<Record<string, boolean>>({ 0: true, 1: true, 2: true });
  const [supportVisible, setSupportVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const els = refs.current.slice(0, 3);
    if (els.some((el) => !el)) return;

    const h = document.documentElement.clientHeight || 800;
    const initial: Record<string, boolean> = {};
    els.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      initial[i] = r.top < h * 0.9 && r.bottom > 0;
      el.setAttribute('data-sec', String(i));
    });
    setSeen(initial);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const k = e.target.getAttribute('data-sec');
          if (!k) return;
          io.unobserve(e.target);
          setSeen((s) => (s[k] ? s : { ...s, [k]: true }));
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    );
    els.forEach((el) => {
      if (el) io.observe(el);
    });

    let scrolled = false;
    const onScroll = () => {
      scrolled = true;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const safety = setTimeout(() => {
      if (scrolled) return;
      setSeen({ 0: true, 1: true, 2: true });
    }, 1800);

    return () => {
      io.disconnect();
      clearTimeout(safety);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const el = supportRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        const entered = entries.some((entry) => entry.isIntersecting);
        if (!entered) return;
        setSupportVisible(true);
        io.unobserve(el);
        io.disconnect();
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const reveal = (index: number) => ({
    opacity: seen[index] ? 1 : 0,
    transform: seen[index] ? 'none' : 'translateY(26px)',
    transition: 'opacity 0.8s ease, transform 0.9s cubic-bezier(0.2,0.85,0.3,1)',
  });

  const renderFacilitySet = (clone: boolean) => (
    <div className={styles.facilityMarqueeSet} aria-hidden={clone ? true : undefined}>
      {centres.map((c) => (
        <a
          key={c.name}
          href="/facilities"
          className={styles.facilityCard}
          style={{
            flex: 'none',
            width: 400,
            maxWidth: '82vw',
            display: 'block',
            background: '#ffffff',
            border: '1px solid rgba(255,255,255,0.32)',
            borderRadius: 16,
            overflow: 'hidden',
            color: '#16413A',
            transition: 'transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease',
          }}
        >
          <div
            role="img"
            aria-label={c.name}
            style={{
              aspectRatio: '16 / 10',
              backgroundColor: '#EEF3F1',
              backgroundImage: `url("${c.img}")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div
            style={{
              padding: '22px 24px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: c.count ? 'space-between' : 'flex-start',
              gap: 14,
            }}
          >
            <span style={{ fontWeight: 600, fontSize: 21, lineHeight: 1.26, color: '#0B4F45' }}>{c.name}</span>
            {c.count ? (
              <span
                style={{
                  flex: 'none',
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: c.count === 'Coming Soon' ? '#E1332A' : '#5A6A66',
                  background: c.count === 'Coming Soon' ? '#FDF1F0' : 'transparent',
                  border: c.count === 'Coming Soon' ? '1px solid #F6D8D5' : 'none',
                  borderRadius: 999,
                  padding: c.count === 'Coming Soon' ? '6px 12px' : 0,
                }}
              >
                {c.count}
              </span>
            ) : null}
          </div>
        </a>
      ))}
      <a
        href="/facilities"
        className={styles.facilityMore}
        style={{
          flex: 'none',
          width: 300,
          maxWidth: '82vw',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 14,
          background: '#ffffff',
          border: '1px solid rgba(255,255,255,0.38)',
          borderRadius: 16,
          padding: '30px 32px',
          color: '#0B4F45',
        }}
      >
        <span style={{ fontWeight: 600, fontSize: 23, lineHeight: 1.24 }}>More departments</span>
        <span style={{ fontSize: 17.5, lineHeight: 1.5, color: '#4E5F5A' }}>
          Theatres, maternity, dental, diagnostics and the wards — all photographed.
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontSize: 19, fontWeight: 700, color: '#0A8E7B' }}>
          Read more
          <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="#0B6558" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h13M12 5.5l6.5 6.5L12 18.5" />
          </svg>
        </span>
      </a>
    </div>
  );

  return (
    <div className={styles.page}>
      {/* ===== HERO ===== */}
      <section id="top" style={{ position: 'relative', overflow: 'hidden', background: '#EAF6F3' }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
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
            >
              <span>MGRH</span>
              <span style={{ opacity: 0.5 }}>/</span>
              <span style={{ color: '#5A6A66' }}>Mahabaleshwar</span>
            </div>
            <h1
              className="siteBannerTitle"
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
            <p style={{ fontSize: 'clamp(18px, 1.5vw, 24px)', lineHeight: 1.5, color: '#45605A', margin: '0 0 40px' }}>
              Comprehensive healthcare for the local and rural population and tourists, with consultations, diagnostic
              tests, medication and hospital stay provided free of charge under one roof.
            </p>
            <div className={styles.heroActions} style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <a
                href="/facilities"
                className={styles.heroPrimary}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 11,
                  background: '#0A8E7B',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: 21,
                  padding: '17px 32px',
                  borderRadius: 999,
                }}
              >
                Our departments
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h13M12 5.5l6.5 6.5L12 18.5" />
                </svg>
              </a>
              <a
                href="/doctors"
                className={styles.heroSecondary}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 11,
                  border: '1px solid #9FD0C7',
                  background: 'rgba(255,255,255,0.7)',
                  color: '#0B5F55',
                  fontWeight: 700,
                  fontSize: 21,
                  padding: '17px 32px',
                  borderRadius: 999,
                }}
              >
                Find a doctor
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT THE HOSPITAL ===== */}
      <section
        ref={(el) => {
          refs.current[0] = el;
        }}
        data-sec="0"
        style={{ maxWidth: MAX_W, margin: '0 auto', padding: '20px var(--page-pad) 0', ...reveal(0) }}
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
            <a
              href="/about#who"
              className={styles.readHistory}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 11,
                background: '#0A8E7B',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: 20,
                padding: '16px 30px',
                borderRadius: 999,
              }}
            >
              Read More
              <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h13M12 5.5l6.5 6.5L12 18.5" />
              </svg>
            </a>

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
              <p style={{ margin: 0, fontWeight: 500, fontSize: 22, lineHeight: 1.46, color: '#0B4F45' }}>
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
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                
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
        <div style={{ position: 'relative', zIndex: 2, maxWidth: MAX_W, margin: '0 auto', padding: '66px var(--page-pad) 70px' }}>
          <div className={styles.glanceGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 22 }}>
            {glance.map((g, i) => {
              const isFree = i === glance.length - 1;
              return (
                <div
                  key={g.label}
                  className={isFree ? styles.freeStat : styles.statCard}
                  style={{
                    borderTop: `3px solid ${isFree ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.36)'}`,
                    padding: isFree ? '30px 28px' : '26px 26px',
                    background: isFree ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)',
                    border: `1px solid ${isFree ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.16)'}`,
                    borderRadius: 20,
                    backdropFilter: 'blur(8px)',
                    boxShadow: isFree ? '0 26px 50px -32px rgba(3,42,36,0.9)' : 'none',
                  }}
                >
                  <div
                    style={{
                      fontWeight: isFree ? 800 : 700,
                      fontSize: isFree ? 64 : 48,
                      lineHeight: 1,
                      letterSpacing: isFree ? '-0.045em' : '-0.026em',
                      color: '#ffffff',
                      marginBottom: 12,
                      textShadow: '0 2px 16px rgba(3,42,36,0.4)',
                    }}
                  >
                    {g.value}
                  </div>
                  <div style={{ fontSize: 18.5, lineHeight: 1.5, color: '#FFFFFF' }}>{g.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== EMERGENCY + REACH ===== */}
      <section
        ref={(el) => {
          refs.current[2] = el;
        }}
        data-sec="2"
        style={{ maxWidth: MAX_W, margin: '0 auto', padding: '80px var(--page-pad) 0', ...reveal(2) }}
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
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <a
                href="tel:+912168260247"
                className={styles.emergencyCall}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  background: '#E1332A',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 20,
                  padding: '16px 30px',
                  borderRadius: 999,
                }}
              >
                +91 21682 60247
              </a>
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
                { label: 'Telephone', value: '+91 21682 60247' },
                { label: 'Email', value: 'info@mgrh-mahabaleshwar.org' },
                { label: 'OPD hours', value: '09:00 am – 01:00 pm and 04:00 pm – 06:00 pm' },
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
                  <span style={{ fontSize: 19.5, lineHeight: 1.5, color: '#23423B' }}>{r.value}</span>
                </div>
              ))}
            </div>
            <a href="tel:+919822737195" className={styles.reachPhone} style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#0A8E7B" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a1 1 0 0 1-1 1A16 16 0 0 1 3 5a1 1 0 0 1 1-1Z" />
              </svg>
              +91 98227 37195
            </a>
          </div>
        </div>
      </section>

      {/* ===== FACILITIES ===== */}
      <section
        ref={(el) => {
          refs.current[1] = el;
        }}
        data-sec="1"
        style={{
          marginTop: 82,
          background: '#0B8574',
          borderTop: '1px solid rgba(255,255,255,0.18)',
          borderBottom: '1px solid rgba(255,255,255,0.18)',
          padding: '68px 0 76px',
          ...reveal(1),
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
          <p style={{ margin: '0 0 34px', fontSize: 21, lineHeight: 1.6, color: 'rgba(255,255,255,0.92)', maxWidth: 900 }}>
            The hospital provides OPD, Emergency and Casualty, ICU, operation theatres, diagnostics, maternity care, wards,
            pharmacy and other essential facilities on one campus.
          </p>

          <div className={styles.facilityMarqueeViewport}>
            <div className={styles.facilityMarqueeTrack}>
              {renderFacilitySet(false)}
              {renderFacilitySet(true)}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SUPPORT US ===== */}
      <section
        ref={supportRef}
        data-sec="support"
        className={`${styles.supportSection} ${supportVisible ? styles.supportVisible : ''}`}
      >
        <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '0 var(--page-pad)' }}>
          <div className={styles.supportHeading}>
            <div className={styles.supportEyebrow}>Your support can help us care for more lives</div>
            <h2 style={{ fontWeight: 500, fontSize: 34, margin: 0, color: '#1F3A34' }}>
              Support <span style={{ fontWeight: 700 }}>us</span>
            </h2>
          </div>
          <p className={styles.supportIntro} style={{ margin: '0 0 32px', fontSize: 21, lineHeight: 1.6, color: '#45605A', maxWidth: 1000 }}>
            You can support the hospital through donations, volunteering and essential equipment.
          </p>
          <div className={styles.supportGrid}>
            {support.map((sp, i) => (
              <div key={sp.title} className={styles.supportCardWrap}>
                <a
                  href="/support"
                  className={styles.supportCard}
                  style={{
                    display: 'block',
                    background: SUPPORT_CARD_BACKGROUNDS[i % SUPPORT_CARD_BACKGROUNDS.length],
                    border: '1px solid rgba(6,80,68,0.08)',
                    borderLeft: `6px solid ${sp.accent}`,
                    borderRadius: 16,
                    padding: '30px 32px 32px',
                    color: '#16413A',
                  }}
                >
                  <h3 style={{ fontWeight: 600, fontSize: 24, lineHeight: 1.22, margin: '0 0 10px', color: '#0B4F45' }}>{sp.title}</h3>
                  <p style={{ margin: '0 0 18px', fontSize: 18.5, lineHeight: 1.56, color: '#4E5F5A' }}>{sp.desc}</p>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontSize: 18, fontWeight: 700, color: '#0B6558' }}>
                    {sp.cta}
                    <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="#0B6558" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h13M12 5.5l6.5 6.5L12 18.5" />
                    </svg>
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
