import Image from 'next/image';
import { introFacts } from './data';
import ProgrammeGroups from './ProgrammeGroups';
import styles from './programmes.module.css';

const MAX_W = 1800;

const BODY_TEXT = { fontSize: 21, lineHeight: 1.62, color: '#45605A' } as const;

export default function ProgrammesPage() {
  return (
    <div className={styles.page}>
      {/* ===== HERO ===== */}
      <section data-sec="s0" className="sitePageBanner" style={{ position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            background: 'linear-gradient(100deg, #10A08A 0%, #14A695 34%, #1BAAA8 66%, #2BB2C4 100%)',
          }}
        />
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, overflow: 'hidden' }}>
          <Image
            src="/images/programmes-hero-clinic.webp"
            width={1600}
            height={533}
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '78% 30%', display: 'block' }}
          
            priority/>
        </div>
        <div
          className="siteBannerOverlay"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            background:
              'linear-gradient(90deg, rgba(3,96,84,0.86) 0%, rgba(4,110,100,0.7) 36%, rgba(10,140,140,0.2) 56%, rgba(69,184,204,0) 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            zIndex: 2,
            right: -120,
            top: -160,
            width: 520,
            height: 520,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 68%)',
            animation: 'mgBloom 18s ease-in-out infinite',
          }}
        />

        <div data-banner-inner className={styles.heroInner} style={{ position: 'relative', zIndex: 4, maxWidth: MAX_W, margin: '0 auto', padding: '0 var(--page-pad)' }}>
          <div className="siteBannerKicker" style={{ display: 'flex', alignItems: 'center', gap: 9, letterSpacing: '0.12em', fontWeight: 500, textTransform: 'uppercase', color: 'rgba(255,255,255,0.72)', marginBottom: 12, flexWrap: 'wrap' }}>
            <span style={{ cursor: 'pointer' }}>Home</span>
            <span style={{ opacity: 0.5 }}>/</span>
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>Programmes</span>
          </div>
          <div style={{ maxWidth: 640 }}>
            <div className="siteBannerKicker" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.28)', color: '#EAF7F4', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '7px 15px', borderRadius: 999 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C7EDE6' }} />
              Twelve Programmes, Free Of Charge
            </div>
            <h1 className="siteBannerTitle" style={{ margin: '0 0 12px', color: '#ffffff' }}>
              Our <span>Programmes</span>
            </h1>
            <p className="siteBannerTagline">
              Preventive and continuing care for the rural community around Mahabaleshwar, delivered from one campus.
            </p>
          </div>
        </div>
      </section>

      {/* ===== HEADING ===== */}
      <section data-sec="s1" style={{ maxWidth: MAX_W, margin: '0 auto', padding: '34px var(--page-pad) 0' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            borderBottom: '1px solid #E6ECEA',
            paddingBottom: 16,
          }}
        >
          <span style={{ width: 30, height: 4, borderRadius: 2, background: '#06A88C', flex: 'none' }} />
          <h2 className={styles.exactHeading} style={{ fontWeight: 500, fontSize: 32, margin: 0, color: '#1F3A34' }}>
            Programmes and <span style={{ fontWeight: 700 }}>Community Service</span>
          </h2>
        </div>
      </section>

      {/* ===== INTRODUCTION ===== */}
      <section data-sec="s2" style={{ maxWidth: MAX_W, margin: '0 auto', padding: '30px var(--page-pad) 4px' }}>
        <div
          className={styles.introGrid}
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.3fr) minmax(320px, 0.7fr)',
            gap: 56,
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 900 }}>
            <p style={{ ...BODY_TEXT, margin: 0 }}>
              Alongside the hospital’s day-to-day services, twelve ongoing programmes extend healthcare beyond the hospital and into
              schools, village centres, community halls, and surrounding villages across Mahabaleshwar.
            </p>
            <p style={{ ...BODY_TEXT, margin: 0 }}>
              Some of these are national health programmes implemented locally, including tuberculosis, leprosy, family planning,
              immunisation, and non-communicable disease control. Others are hospital-led clinics and health camps for mothers,
              children, school students, and blood donors.
            </p>
            <p style={{ ...BODY_TEXT, margin: 0 }}>
              Select any programme below to learn more about the services it provides. All consultations, diagnostic tests,
              medicines, and hospitalisation related to these programmes are provided free of charge.
            </p>
          </div>
          <div
            style={{
              background: '#F1F8F6',
              borderRadius: 16,
              padding: '26px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            {introFacts.map((f) => (
              <div key={f.label}>
                <div style={{ fontWeight: 700, fontSize: 27, lineHeight: 1, color: '#0A5F52' }}>{f.value}</div>
                <div style={{ fontSize: 17, lineHeight: 1.5, color: '#4E5F5A', marginTop: 6 }}>{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProgrammeGroups>
        {/* ===== CAMP BAND ===== */}
        <section data-sec="s4" style={{ maxWidth: MAX_W, margin: '0 auto', padding: '46px var(--page-pad) 70px' }}>
          <div
            style={{
              background: '#F1F8F6',
              border: '1px solid #E1F3EF',
              borderRadius: 20,
              padding: '38px 42px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 34,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ maxWidth: 760 }}>
              <h3 className={styles.exactHeading} style={{ fontWeight: 600, fontSize: 28, margin: '0 0 12px', color: '#0B4F45' }}>Want to join a camp or clinic?</h3>
              <p className="mgBodyText" style={{ margin: 0 }}>
                Call the hospital for clinic days, camp dates and referral guidance. Consultations, tests and medication are provided
                free of charge.
              </p>
            </div>
            <a
              href="tel:+919822737195"
              className={`mgButton ${styles.campBtn}`}
              style={{ background: '#0A8E7B', color: '#ffffff' }}
            >
              <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a1 1 0 0 1-1 1A16 16 0 0 1 3 5a1 1 0 0 1 1-1Z" />
              </svg>
              Call the hospital
            </a>
          </div>
        </section>
      </ProgrammeGroups>
    </div>
  );
}
