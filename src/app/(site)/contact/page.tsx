'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { contactDetails, contactHours, type ContactDetailIcon } from './data';
import styles from './contact.module.css';

function DetailIcon({ kind }: { kind: ContactDetailIcon }) {
  const common = {
    width: 25,
    height: 25,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#0A5F52',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  if (kind === 'location') {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
        <path d="M12 12.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z" />
      </svg>
    );
  }
  if (kind === 'phone') {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a1 1 0 0 1-1 1A16 16 0 0 1 3 5a1 1 0 0 1 1-1Z" />
      </svg>
    );
  }
  if (kind === 'mail') {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M3 5.5h18v13H3z" />
        <path d="M3.5 6.5 12 13l8.5-6.5" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden="true">
      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
      <path d="M3.2 12h17.6" />
      <path d="M12 3a14 14 0 0 1 0 18A14 14 0 0 1 12 3Z" />
    </svg>
  );
}

export default function ContactPage() {
  const [aerialOpen, setAerialOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAerialOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className={styles.page}>
      {/* ===== HERO ===== */}
      <section data-sec="s0" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, #10A08A 0%, #14A695 34%, #1BAAA8 66%, #2BB2C4 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: '#48A8A2' }} />
        <div className={styles.heroArt} style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '52%', overflow: 'hidden' }}>
          <Image src="/images/contact-hero.webp"
            width={1199}
            height={1102} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 52%', display: 'block' }}
            priority/>
        </div>
        <div className="siteBannerOverlay" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(3,96,84,0.72) 0%, rgba(4,110,100,0.62) 36%, rgba(10,140,140,0.28) 68%, rgba(69,184,204,0) 100%)' }} />
        <div className={styles.heroGrid} style={{ position: 'relative', zIndex: 2, maxWidth: 1800, margin: '0 auto', padding: '52px var(--page-pad) 76px', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(320px, 400px)', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 17, letterSpacing: '0.12em', fontWeight: 500, textTransform: 'uppercase', color: 'rgba(255,255,255,0.74)', marginBottom: 20, flexWrap: 'wrap' }}>
              <span style={{ cursor: 'pointer' }}>Home</span><span style={{ opacity: 0.5 }}>/</span>
              <span style={{ color: 'rgba(255,255,255,0.6)' }}>Contact Us</span>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.28)', color: '#EAF7F4', fontSize: 17, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '7px 15px', borderRadius: 999, marginBottom: 22 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C7EDE6' }} />
              Open everyday of the year
            </div>
            <h1 className="siteBannerTitle" style={{ fontWeight: 500, fontSize: 62, lineHeight: 1.02, margin: '0 0 20px', color: '#FFFFFF', letterSpacing: '-0.03em' }}>Contact <span style={{ fontWeight: 700 }}>Us</span></h1>
            <p style={{ fontSize: 23, lineHeight: 1.5, color: 'rgba(255,255,255,0.92)', margin: 0, maxWidth: 780 }}>Have a question, need information about our services, or need help reaching the hospital?</p>
          </div>
          <div className={styles.heroSpacer} />
        </div>
      </section>

      {/* ===== CONTACT DETAILS + PHOTO ===== */}
      <section data-sec="s1" style={{ maxWidth: 1800, margin: '0 auto', padding: '56px var(--page-pad) 0' }}>
        <div className={styles.detailsGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))', gap: 56, alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, borderBottom: '1px solid #E6ECEA', paddingBottom: 14, marginBottom: 30 }}>
              <span style={{ width: 30, height: 4, borderRadius: 2, background: '#06A88C', flex: 'none' }} />
              <h2 style={{ fontWeight: 600, fontSize: 31, margin: 0, color: '#1F3A34' }}>Reach the Hospital</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {contactDetails.map((d) => (
                <div key={d.label} style={{ display: 'grid', gridTemplateColumns: '54px 1fr', gap: 20, alignItems: 'start', padding: '22px 0', borderBottom: '1px solid #F1F5F3' }}>
                  <div style={{ width: 54, height: 54, borderRadius: 12, background: '#E1F3EF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <DetailIcon kind={d.icon} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14.5px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0B7F73', marginBottom: 7 }}>{d.label}</div>
                    <div className={styles.detailValue} style={{ fontSize: 21, lineHeight: 1.55, color: '#23423B' }}>{d.value}</div>
                    {d.hasExtra && <div className={styles.detailValue} style={{ fontSize: 21, lineHeight: 1.55, color: '#23423B' }}>{d.extra}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ borderTop: '4px solid #E1332A', overflow: 'hidden', background: '#EEF3F1', aspectRatio: '693/484' }}>
              <Image src="/images/contact-hospital.webp"
                width={1600}
                height={900} alt="The hospital building at Mahabaleshwar" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            loading="lazy"/>
            </div>
            <div style={{ margin: '11px 2px 0', fontSize: 17, color: '#5A6A66' }}>The hospital on Medha Road, Mahabaleshwar</div>

            <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2, background: '#E6EFEC', borderRadius: 14, overflow: 'hidden' }}>
              {contactHours.map((h) => (
                <div key={h.title} style={{ background: '#F4FAF8', padding: '24px 26px' }}>
                  <div style={{ fontWeight: 600, fontSize: 19, color: '#12564C', marginBottom: 6 }}>{h.title}</div>
                  <div style={{ fontSize: 18, lineHeight: 1.5, color: '#4E5F5A' }}>{h.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAP ===== */}
      <section data-sec="s2" style={{ maxWidth: 1800, margin: '0 auto', padding: '60px var(--page-pad) 90px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, borderBottom: '1px solid #E6ECEA', paddingBottom: 14, marginBottom: 26 }}>
          <span style={{ width: 30, height: 4, borderRadius: 2, background: '#06A88C', flex: 'none' }} />
          <h2 style={{ fontWeight: 600, fontSize: 31, margin: 0, color: '#1F3A34' }}>Finding us</h2>
        </div>
        <p style={{ margin: '0 0 26px', fontSize: 21, lineHeight: 1.6, color: '#45605A', maxWidth: 900 }}>The hospital sits on Medha Road, a short drive from the Mahabaleshwar bus stand, with the campus set back among the trees.</p>
        <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', border: '1px solid #DDEEEA', background: '#EEF3F1' }}>
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=73.63%2C17.895%2C73.72%2C17.955&layer=mapnik&marker=17.9247%2C73.6577"
            title="Map of Morarji Gokuldas Rural Hospital, Mahabaleshwar"
            className={styles.mapFrame}
            style={{ width: '100%', height: 620, border: 0, display: 'block' }}
          />
          <button
            type="button"
            onClick={() => setAerialOpen(true)}
            aria-label="See the aerial view"
            className={`${styles.redPill} ${styles.mapPill}`}
            style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', display: 'inline-flex', alignItems: 'center', gap: 11, background: '#E1332A', color: '#FFFFFF', fontFamily: 'inherit', fontWeight: 700, fontSize: 19, padding: '15px 26px', border: 'none', borderRadius: 999, cursor: 'pointer', boxShadow: '0 18px 40px -14px rgba(120,20,14,0.6)', animation: 'mgRing 2.6s ease-out infinite' }}
          >
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
              <circle cx={12} cy={10} r={2.6} />
            </svg>
            See the aerial view
          </button>
        </div>
        <div style={{ margin: '12px 2px 0', fontSize: 17, color: '#5A6A66' }}>Mahabaleshwar - Medha Road, District - Satara – 412 806, Maharashtra</div>
      </section>

            {/* ===== AERIAL LIGHTBOX ===== */}
      {aerialOpen && (
        <div
          onClick={() => setAerialOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 150, background: '#04302A', overflow: 'hidden', animation: 'mgFade 0.3s ease', cursor: 'zoom-out' }}
        >
          <Image src="/images/contact-aerial-view.webp"
            width={1600}
            height={901} alt="The hospital campus at Mahabaleshwar, seen from above" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block', animation: 'mgAerial 40s ease-in-out infinite' }}
            priority/>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(4,52,45,0.62) 0%, rgba(4,52,45,0.05) 34%, rgba(4,52,45,0.72) 100%)', pointerEvents: 'none' }} />
          <div className={styles.aerialTop} style={{ position: 'absolute', left: 0, right: 0, top: 0, padding: '34px 40px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24 }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 11, fontSize: 16, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#9FDFD6', marginBottom: 14 }}>
                <span style={{ width: 42, height: 3, borderRadius: 2, background: '#E1332A' }} />
                Mahabaleshwar · Satara District
              </div>
              <h3 className={styles.aerialTitle} style={{ fontWeight: 500, fontSize: 46, lineHeight: 1.06, margin: 0, color: '#FFFFFF', letterSpacing: '-0.03em' }}>The campus, <span style={{ fontWeight: 700 }}>from above.</span></h3>
            </div>
            <button
              type="button"
              onClick={() => setAerialOpen(false)}
              aria-label="Close"
              className={styles.aerialClose}
              style={{ flex: 'none', width: 50, height: 50, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.44)', background: 'rgba(0,0,0,0.24)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.4} strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className={styles.aerialBottom} style={{ position: 'absolute', left: 40, right: 40, bottom: 36, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 30, flexWrap: 'wrap' }}>
            <p style={{ margin: 0, fontSize: 21, lineHeight: 1.55, color: 'rgba(255,255,255,0.92)', maxWidth: 700 }}>Green roofs among the evergreen canopy on Medha Road — the hospital wards, theatres and OPD block sit at the centre of the frame.</p>
            <span style={{ fontSize: '16.5px', color: 'rgba(255,255,255,0.72)' }}>Click anywhere to close</span>
          </div>
        </div>
      )}

    </div>
  );
}
