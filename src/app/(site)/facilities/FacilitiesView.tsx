import Image from 'next/image';
import type { CSSProperties } from 'react';
import { fallbackGroups, type FacilityGroup, type FacilityShot } from './data';
import { HOSPITAL_PHONE, HOSPITAL_TEL } from '../siteChromeShared';
import styles from './facilities.module.css';
import FacilitiesBackToTop from './FacilitiesBackToTop';
import FacilitiesJumpBar, { type FacilitiesJump } from './FacilitiesJumpBar';
import FacilitiesLaunchNotice from './FacilitiesLaunchNotice';
import DragMarquee from '@/components/DragMarquee';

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
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Image
        src={shot.src}
        alt={clone ? '' : shot.label}
        fill
        sizes={clone || marquee ? '(max-width: 767px) 82vw, 450px' : '(max-width: 1023px) calc(100vw - 32px), 320px'}
        className={styles.shotImage}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function ShotCarousel({ shots, slot }: { shots: FacilityShot[]; slot: string }) {
  const visibleShots = shots.filter((shot) => shot.src);
  if (!visibleShots.length) return null;

  const hasMany = visibleShots.length > 3;
  const stripShots = visibleShots.slice(0, 4);
  const columnCount = visibleShots.length >= 3 ? 3 : visibleShots.length;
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
      <div className={styles.shotGrid} style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}>{visibleShots.slice(0, 3).map((shot) => frame(shot, false))}</div>
      <DragMarquee className={styles.shotMarquee} trackClassName={styles.shotTrack}>
        <div className={styles.shotSet}>{stripShots.map((shot) => frame(shot, false))}</div>
        <div className={styles.shotSet} aria-hidden="true">{stripShots.map((shot) => frame(shot, true))}</div>
      </DragMarquee>
    </div>
  );
}

function GroupSection({ group }: { group: FacilityGroup }) {
  return (
    <section id={group.id} data-sec={group.id} className={styles.anchorSection} style={{ background: group.bg }}>
      <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '40px var(--page-pad) 44px' }}>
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
          <p className="mgBodyText" style={{ margin: 0, maxWidth: 560 }}>{group.blurb}</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 34 }}>
          {group.items.map((f) => {
            if (f.slot === 'p-additional') {
              const shot = f.shots.find((item) => item.src);
              return (
                <div key={f.slot} data-equal-row className={styles.itemGrid} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  <div style={{ maxWidth: 900 }}>
                    <h3 style={{ fontWeight: 600, fontSize: 24, margin: '0 0 10px', color: '#1F3A34', lineHeight: 1.26 }}>
                      {f.name}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {f.paras.map((para, i) => (
                        <p key={i} className="mgBodyText" style={{ margin: 0 }}>
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      maxWidth: 860,
                      aspectRatio: '16 / 9',
                      overflow: 'hidden',
                      borderRadius: 12,
                      background: '#eef3f1',
                    }}
                  >
                    {shot ? (
                      <Image
                        src={shot.src}
                        alt={shot.label}
                        fill
                        sizes="(max-width: 1023px) calc(100vw - 32px), 860px"
                        className={styles.shotImage}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: 'center' }}
                      />
                    ) : null}
                  </div>
                </div>
              );
            }

            return (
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
                      <p key={i} className="mgBodyText" style={{ margin: 0 }}>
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
            );
          })}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 34 }}>
          <FacilitiesBackToTop />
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
  const allGroups = [...groupsTop, ...groupsBottom];
  const jumps: FacilitiesJump[] = [
    ...allGroups.map((g) => ({ id: g.id, label: g.title, soon: false })),
    ...COMING_SOON.map((s) => ({ id: s.id, label: `${s.name} · Coming Early 2027`, soon: true })),
  ];
  // Matches the jump bar island's initial measurements; the island updates it after measuring.
  const pageStyle = {
    '--facilities-anchor-offset': '211px',
  } as CSSProperties;

  return (
    <div className={styles.page} style={pageStyle} data-facilities-page>
      {/* ===== HERO ===== */}
      <section data-sec="hero" className="sitePageBanner" style={{ position: 'relative', overflow: 'hidden' }}>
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
            src="/images/facilities-banner.webp"
            width={2000}
            height={857}
            alt=""
            sizes="100vw"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'right center',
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
    pointerEvents: 'none',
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
      <FacilitiesJumpBar jumps={jumps} />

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
            href={HOSPITAL_TEL}
            className={`mgButton ${styles.callBtn}`}
            style={{ background: '#ffffff', color: '#0B6558' }}
          >
            {HOSPITAL_PHONE}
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
            <div className={styles.comingBadge}>Coming Early 2027</div>
            <h2 style={{ fontWeight: 600, fontSize: 27, margin: '10px 0 8px', color: '#12564C' }}>{s.name}</h2>
            <p style={{ margin: 0, fontSize: 18, color: '#4E5F5A', maxWidth: 680 }}>
              We are expanding our care for you. {s.name} will join our facilities in early 2027.
            </p>
          </div>
        </section>
      ))}

      {/* ===== OPENING SOON ANNOUNCEMENT ===== */}
      <FacilitiesLaunchNotice />
    </div>
  );
}
