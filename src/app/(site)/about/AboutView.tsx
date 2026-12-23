import type { CSSProperties } from 'react';
import Image from 'next/image';
import { whyCards } from './data';
import styles from './about.module.css';
import AboutJumpBar from './AboutJumpBar';
import AboutReadMore from './AboutReadMore';
import AboutTimeline from './AboutTimeline';

const MAX_W = 1800;

const whyIcons = [
  <svg key="bed" width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#0A7A6A" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 18V8" />
    <path d="M3 13h18v5" />
    <path d="M21 18v-3" />
    <path d="M7 13v-2.5a1.5 1.5 0 0 1 1.5-1.5H11a2 2 0 0 1 2 2v2" />
  </svg>,
  <svg key="clock" width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#0A7A6A" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <circle cx={12} cy={12} r={9} />
    <path d="M12 7v5l3 2" />
  </svg>,
  <svg key="specialist" width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#0A7A6A" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3v6a4 4 0 0 0 8 0V3" />
    <path d="M10 13v3a4 4 0 0 0 8 0v-2" />
    <circle cx={18} cy={12} r={2} />
  </svg>,
  <svg key="community" width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#0A7A6A" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 20h18" />
    <path d="M5 20V10l5-4 5 4v10" />
    <path d="M15 20v-6h4v6" />
    <path d="M9 20v-4h2v4" />
  </svg>,
];

function SectionHead({ title, id }: { title: string; id?: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 14,
        borderBottom: '1px solid #E6ECEA',
        paddingBottom: 14,
      }}
    >
      <span style={{ width: 30, height: 4, borderRadius: 2, background: '#06A88C' }} />
      <h2 id={id} style={{ fontWeight: 600, fontSize: 33, margin: 0, color: '#1F3A34' }}>{title}</h2>
    </div>
  );
}

export default function AboutView() {
  // Matches the initial SSR value of the jump bar's measurements; AboutJumpBar
  // updates the live value on each section after the header/bar are measured.
  const anchorStyle = { '--about-section-offset': '255px' } as CSSProperties;

  return (
    <div className={styles.page}>
      {/* ===== STICKY SECTION JUMP ===== */}
      <AboutJumpBar />

      {/* ===== HERO ===== */}
      <section data-sec="s0" className="sitePageBanner" style={{ position: 'relative', overflow: 'hidden', borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, background: 'linear-gradient(100deg, #10A08A 0%, #14A695 34%, #1BAAA8 66%, #2BB2C4 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, overflow: 'hidden' }}>
          <Image
            src="/images/about-banner.webp"
            width={1600}
            height={900}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 30%',
              transformOrigin: 'center 30%',
              display: 'block',
            }}
            priority
          />
        </div>
        <div
          className="siteBannerOverlay"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
          }}
        />
        <div data-banner-inner className={styles.heroInner} style={{ position: 'relative', zIndex: 4, maxWidth: MAX_W, margin: '0 auto', padding: '0 var(--page-pad)' }}>
          <div className="siteBannerKicker" style={{ display: 'flex', alignItems: 'center', gap: 9, letterSpacing: '0.12em', fontWeight: 500, textTransform: 'uppercase', color: 'rgba(255,255,255,0.72)', marginBottom: 12, flexWrap: 'wrap' }}>
            <span style={{ cursor: 'pointer' }}>Home</span>
            <span style={{ opacity: 0.5 }}>/</span>
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>About Us</span>
          </div>
          <div style={{ maxWidth: 640 }}>
            <div className="siteBannerKicker" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.28)', color: '#EAF7F4', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '7px 15px', borderRadius: '999px' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C7EDE6' }} />
              Serving Mahabaleshwar Since 1914
            </div>
            <h1 className="siteBannerTitle" style={{ margin: '0 0 12px', color: '#ffffff' }}>
              About <span>Us</span>
            </h1>
            <p className="siteBannerTagline">
              Situated in the lush green landscape of Mahabaleshwar, District Satara, Maharashtra, India
            </p>
          </div>
        </div>
      </section>

      {/* ===== WHO WE ARE ===== */}
      <section data-sec="s1" id="who" className={styles.anchorSection} style={{ maxWidth: MAX_W, margin: '0 auto', padding: '48px var(--page-pad) 10px', ...anchorStyle }}>
        <div style={{ marginBottom: 20 }}>
          <SectionHead title="Who We Are" />
        </div>

        <div
          data-equal-row
          className={styles.whoGrid}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))',
            gap: 56,
            alignItems: 'stretch',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <p className="mgKeepParagraph mgLegacyLine">
              Serving Maharashtra <span style={{ fontWeight: 700 }}>Since 1914</span>
            </p>
            <div style={{ flex: 1 }}>
              <AboutReadMore />
            </div>
          </div>
          <div className={styles.whoImageCol} style={{ display: 'flex', flexDirection: 'column' }}>
            <div className={styles.whoImageBox} style={{ flex: 1, minHeight: 320, overflow: 'hidden', background: '#EEF3F1', borderTop: '4px solid #E1332A' }}>
              <Image
                src="/images/about-hospital-front.webp"
                width={695}
                height={487}
                alt="The renovated hospital building, Mahabaleshwar"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              
            loading="lazy"/>
            </div>
            <div style={{ margin: '11px 2px 0', fontSize: 18, color: '#5A6A66' }}>Renovated Hospital Building in 2019</div>
          </div>
        </div>
      </section>

      <section className={styles.donorWall} aria-labelledby="valued-donors-heading">
        <div className={styles.donorWallGrid}>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.donorWallImage}
              src="/images/mgrh-donor-board.jpg"
              alt="Morarji Gokuldas Rural Hospital donor board"
              loading="lazy"
            />
          </div>
          <div>
            <SectionHead title="Our Valued Donors" id="valued-donors-heading" />
            <div className={styles.donorWallCopy}>
              <p className="mgBodyText">
                The continued support and generosity of our donors have played an important role in the development of
                Morarji Gokuldas Rural Hospital. Their contributions have helped strengthen the hospital&apos;s
                infrastructure, enhance medical facilities and extend quality healthcare to the community, free of
                charge.
              </p>
              <p className="mgBodyText">
                We express our sincere gratitude to all our donors for their trust, generosity and commitment to the
                hospital&apos;s mission of making healthcare accessible to all.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INTRODUCTION / HISTORY ===== */}
      <section data-sec="s2"
        id="history"
        className={styles.anchorSection}
        style={{
          position: 'relative',
          marginTop: 54,
          padding: '52px 0 20px',
          background: 'linear-gradient(180deg, #F4FAF8 0%, #ffffff 100%)',
          ...anchorStyle,
        }}
      >
        <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '0 var(--page-pad)' }}>
          <div style={{ marginBottom: 12 }}>
            <SectionHead title="Our History" />
          </div>
          <p style={{ margin: '26px 0 0', fontSize: 21, lineHeight: 1.6, color: '#6A7A76', maxWidth: 720 }}>
            A hundred years of care, in eleven decades of custody.
          </p>
        </div>
        <AboutTimeline />
      </section>

      {/* ===== VISION & MISSION ===== */}
      <section data-sec="s3" id="vision" className={styles.anchorSection} style={{ maxWidth: MAX_W, margin: '0 auto', padding: '48px var(--page-pad) 10px', ...anchorStyle }}>
        <div style={{ marginBottom: 32 }}>
          <SectionHead title="Our Vision and Mission" />
        </div>
        <div className={styles.vmGrid} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'stretch' }}>
          <div
            className={`${styles.visionCard} ${styles.vmCard}`}
            style={{
              position: 'relative',
              overflow: 'hidden',
              background: '#E8F6F3',
              borderRadius: '20px 20px 130px 20px',
              padding: '36px 38px 40px',
              transition: 'box-shadow 0.35s ease',
            }}
          >
            <div
              style={{
                position: 'absolute',
                right: -40,
                bottom: -60,
                width: 220,
                height: 220,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(6,168,140,0.14) 0%, rgba(6,168,140,0) 70%)',
              }}
            />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
              <span
                style={{
                  height: 6,
                  borderRadius: 3,
                  background: '#06A88C',
                  width: '44px',
                }}
              />
              <h3 style={{ fontWeight: 500, fontSize: 32, margin: 0, color: '#1F3A34', whiteSpace: 'nowrap' }}>
                Our <span style={{ fontWeight: 700 }}>Vision</span>
              </h3>
            </div>
            <p style={{ position: 'relative', margin: 0, fontSize: 24, lineHeight: 1.62, color: '#23423B', maxWidth: 430 }}>
              To be the preferred Primary Care Hospital in the region providing state-of-the-art medical facilities with
              care and compassion
            </p>
          </div>
          <div
            className={`${styles.missionCard} ${styles.vmCard}`}
            style={{
              position: 'relative',
              overflow: 'hidden',
              background: '#E4F4F6',
              borderRadius: '20px 20px 130px 20px',
              padding: '36px 38px 40px',
              transition: 'box-shadow 0.35s ease',
            }}
          >
            <div
              style={{
                position: 'absolute',
                right: -40,
                bottom: -60,
                width: 220,
                height: 220,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(69,184,204,0.16) 0%, rgba(69,184,204,0) 70%)',
              }}
            />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
              <span
                style={{
                  height: 6,
                  borderRadius: 3,
                  background: '#45B8CC',
                  width: '44px',
                }}
              />
              <h3 style={{ fontWeight: 500, fontSize: 32, margin: 0, color: '#1F3A34', whiteSpace: 'nowrap' }}>
                Our <span style={{ fontWeight: 700 }}>Mission</span>
              </h3>
            </div>
            <p style={{ position: 'relative', margin: 0, fontSize: 24, lineHeight: 1.62, color: '#23423B', maxWidth: 450 }}>
              To deliver Quality Healthcare to both the local &amp; rural population and tourists in the region, offering
              comprehensive services including consultations, diagnostic tests, medication and hospital stay all
              provided free of charge under one roof
            </p>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section data-sec="s4" id="why" className={styles.anchorSection} style={{ maxWidth: MAX_W, margin: '0 auto', padding: '56px var(--page-pad) 10px', ...anchorStyle }}>
        <div style={{ marginBottom: 14 }}>
          <SectionHead title="Why Choose Us" />
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 24,
            marginTop: 32,
          }}
        >
          {whyCards.map((card, i) => (
            <div
              key={card.number}
              className={styles.whyCard}
              style={{
                position: 'relative',
                overflow: 'hidden',
                background: '#ffffff',
                border: '1px solid #DCEBE7',
                borderRadius: '20px 20px 90px 20px',
                padding: '34px 32px 40px',
                transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  right: 22,
                  top: 12,
                  fontWeight: 700,
                  fontSize: 84,
                  lineHeight: 1,
                  color: '#E8F6F3',
                  letterSpacing: '-0.04em',
                }}
              >
                {card.number}
              </div>
              <div
                style={{
                  position: 'relative',
                  width: 60,
                  height: 60,
                  borderRadius: 16,
                  background: '#E1F3EF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 22,
                }}
              >
                {whyIcons[i]}
              </div>
              <h3
                style={{
                  position: 'relative',
                  fontWeight: 700,
                  fontSize: 26,
                  lineHeight: 1.22,
                  margin: '0 0 12px',
                  color: '#0B4F45',
                }}
              >
                {card.title}
              </h3>
              <p style={{ position: 'relative', margin: 0, fontSize: 21, lineHeight: 1.55, color: '#4E5F5A' }}>
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== LOCATION ===== */}
      <section data-sec="s5" id="location" className={styles.anchorSection} style={{ maxWidth: MAX_W, margin: '0 auto', padding: '50px var(--page-pad) 10px', ...anchorStyle }}>
        <div style={{ marginBottom: 28 }}>
          <SectionHead title="Where We Are" />
        </div>
        <div
          data-equal-row
          className={styles.locationGrid}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(330px, 100%), 1fr))',
            gap: 44,
            alignItems: 'start',
          }}
        >
          <div>
            <div style={{ borderTop: '4px solid #E1332A', overflow: 'hidden', background: '#EEF3F1', aspectRatio: '16 / 10' }}>
              <Image
                src="/images/campus-aerial.webp"
                width={1600}
                height={900}
                alt="Close aerial view of the hospital building"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 55%',
                  display: 'block',
                  animation: 'mgPan 28s ease-in-out infinite',
                }}
              
            loading="lazy"/>
            </div>
            <div style={{ margin: '11px 2px 0', fontSize: 17, color: '#5A6A66' }}>The hospital building, seen from above</div>
          </div>
          <div>
            <h3 style={{ fontWeight: 600, fontSize: 28, margin: '0 0 14px', color: '#1F3A34', lineHeight: 1.26 }}>
              Aerial view of MORARJI GOKULDAS RURAL HOSPITAL, in Mahabaleshwar
            </h3>
            <p style={{ margin: '0 0 24px', fontSize: 22, lineHeight: 1.62, color: '#4E5F5A' }}>
              Situated in the lush green landscape of Mahabaleshwar, District Satara, Maharashtra, India
            </p>
          </div>
          <div>
            <Image
              src="/images/about-map-full.webp"
              width={360}
              height={282}
              alt="Map of Maharashtra showing Mumbai, Pune, Mahabaleshwar and Satara"
              style={{ width: '100%', maxWidth: 360, display: 'block' }}
            
            loading="lazy"/>
            <div style={{ margin: '11px 2px 0', fontSize: 17, color: '#5A6A66' }}>
              Mahabaleshwar sits in Satara District, south of Pune
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
