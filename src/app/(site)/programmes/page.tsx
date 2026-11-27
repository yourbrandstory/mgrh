'use client';

import Image from 'next/image';
import { Fragment, useState } from 'react';
import { introFacts, programmeGroups, programmeItems, type ProgrammeGroup } from './data';
import styles from './programmes.module.css';

const MAX_W = 1800;

const GROUP_IMAGES: Record<string, string> = {
  'Mother & Child Health': '/images/programme-mother-child-health.webp',
  'Communicable Disease Control': '/images/programme-communicable-disease-control.webp',
  'Non-Communicable Disease & Prevention': '/images/programme-non-communicable-disease-prevention.webp',
  'Community Outreach': '/images/programme-community-outreach.webp',
};

const BODY_TEXT = { fontSize: 21, lineHeight: 1.62, color: '#45605A' } as const;

function ProgramCard({
  group,
  open,
  toggle,
}: {
  group: ProgrammeGroup;
  open: Record<number, boolean>;
  toggle: (index: number) => void;
}) {
  const rows = group.names
    .map((name) => programmeItems.findIndex((it) => it.name === name))
    .filter((i) => i >= 0)
    .map((i) => ({ index: i, item: programmeItems[i] }));

  return (
    <div
      id={`grp-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`}
      style={{
        scrollMarginTop: 72,
        background: '#ffffff',
        border: '1px solid #E0EDE9',
        borderRadius: 20,
        padding: '40px 44px 42px',
        boxShadow: '0 28px 56px -46px rgba(6,80,68,0.45)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <span style={{ width: 34, height: 5, borderRadius: 3, background: group.accent, flex: 'none' }} />
        <span
          style={{
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#7A8C87',
          }}
        >
          {rows.length} programmes
        </span>
      </div>
      <div className={styles.programGrid}>
        <div className={styles.programBody}>
          <h2
            style={{
              fontWeight: 600,
              fontSize: 32,
              lineHeight: 1.16,
              letterSpacing: '-0.02em',
              margin: '0 0 14px',
              color: '#0B4F45',
            }}
          >
            {group.title}
          </h2>
          <p style={{ margin: '0 0 28px', fontSize: 20, lineHeight: 1.6, color: '#4E5F5A', maxWidth: 640 }}>{group.desc}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {rows.map(({ index, item }) => {
              const isOpen = Boolean(open[index]);
              return (
                <div
                  key={item.name}
                  style={{
                    border: `1px solid ${isOpen ? '#A8D6CC' : '#E0EDE9'}`,
                    background: isOpen ? '#F4FAF8' : '#ffffff',
                    borderRadius: 12,
                    overflow: 'hidden',
                    transition: 'border-color 0.3s ease, background 0.3s ease',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen ? 'true' : 'false'}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: '15px 18px',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ flex: 'none', width: 10, height: 10, borderRadius: '50%', background: group.accent }} />
                    <span style={{ flex: 1, minWidth: 0, fontWeight: 600, fontSize: 19.5, lineHeight: 1.3, color: '#12564C' }}>
                      {item.name}
                    </span>
                    <svg
                      width={20}
                      height={20}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0A8E7B"
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        flex: 'none',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.35s cubic-bezier(0.22,0.85,0.28,1)',
                      }}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  <div
                    style={{
                      overflow: 'hidden',
                      maxHeight: isOpen ? '220px' : '0px',
                      opacity: isOpen ? 1 : 0,
                      transition: 'max-height 0.42s cubic-bezier(0.22,0.85,0.28,1), opacity 0.3s ease',
                    }}
                  >
                    <p className={styles.accText} style={{ margin: 0, padding: '0 18px 18px 42px', fontSize: 18, lineHeight: 1.6, color: '#4E5F5A' }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className={styles.programImageWrap}>
          <Image
            src={GROUP_IMAGES[group.title]}
            width={1600}
            height={2143}
            alt={group.title}
            className={styles.programImage}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

export default function ProgrammesPage() {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const toggle = (index: number) => setOpen((prev) => (prev[index] ? {} : { [index]: true }));

  return (
    <div className={styles.page}>
      {/* ===== HERO ===== */}
      <section data-sec="s0" style={{ position: 'relative', overflow: 'hidden' }}>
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

        <div className={styles.heroInner} style={{ position: 'relative', zIndex: 4, maxWidth: MAX_W, margin: '0 auto', padding: '52px var(--page-pad) 84px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              fontSize: 15,
              letterSpacing: '0.12em',
              fontWeight: 500,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.72)',
              marginBottom: 40,
              flexWrap: 'wrap',
            }}
          >
            <span style={{ cursor: 'pointer' }}>Home</span>
            <span style={{ opacity: 0.5 }}>/</span>
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>Programmes</span>
          </div>
          <div style={{ maxWidth: 640 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: 'rgba(255,255,255,0.16)',
                border: '1px solid rgba(255,255,255,0.28)',
                color: '#EAF7F4',
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '7px 15px',
                borderRadius: 999,
                marginBottom: 22,
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C7EDE6' }} />
              Twelve programmes, free of charge
            </div>
            <h1
              className="siteBannerTitle"
              style={{
                fontWeight: 500,
                fontSize: 62,
                lineHeight: 1.02,
                margin: '0 0 20px',
                color: '#ffffff',
                letterSpacing: '-0.025em',
              }}
            >
              Our <span style={{ fontWeight: 700 }}>Programmes</span>
            </h1>
            <p style={{ fontSize: 22, lineHeight: 1.6, color: 'rgba(255,255,255,0.92)', margin: 0, maxWidth: 560 }}>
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
          <h2 style={{ fontWeight: 500, fontSize: 32, margin: 0, color: '#1F3A34' }}>
            Programs and <span style={{ fontWeight: 700 }}>Community Service</span>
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

      {/* ===== FIRST TWO PROGRAMS ===== */}
      <section data-sec="s3" id="programmes" style={{ maxWidth: MAX_W, margin: '0 auto', padding: '34px var(--page-pad) 20px', scrollMarginTop: 52 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 46 }}>
          {programmeGroups.slice(0, 2).map((g) => (
            <ProgramCard key={g.title} group={g} open={open} toggle={toggle} />
          ))}
        </div>
      </section>

      {/* ===== CAMP BAND ===== */}
      <section data-sec="s4" className={styles.campBand} style={{ background: '#0B8574', color: '#ffffff' }}>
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
            <h3 style={{ fontWeight: 600, fontSize: 28, margin: '0 0 12px', color: '#ffffff' }}>Want to join a camp or clinic?</h3>
            <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: 'rgba(255,255,255,0.94)' }}>
              Call the hospital for clinic days, camp dates and referral guidance. Consultations, tests and medication are provided
              free of charge.
            </p>
          </div>
          <a
            href="tel:+919822737195"
            className={styles.campBtn}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              background: 'transparent',
              border: '2px solid #ffffff',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: 18,
              padding: '13px 26px',
              borderRadius: 999,
              whiteSpace: 'nowrap',
            }}
          >
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a1 1 0 0 1-1 1A16 16 0 0 1 3 5a1 1 0 0 1 1-1Z" />
            </svg>
            Call the hospital
          </a>
        </div>
      </section>

      {/* ===== REMAINING PROGRAMS ===== */}
      <section data-sec="s5" style={{ maxWidth: MAX_W, margin: '0 auto', padding: '46px var(--page-pad) 70px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 46 }}>
          {programmeGroups.slice(2).map((g) => (
            <Fragment key={g.title}>
              <ProgramCard group={g} open={open} toggle={toggle} />
            </Fragment>
          ))}
        </div>
      </section>
    </div>
  );
}
