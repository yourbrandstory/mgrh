'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { programmeGroups, programmeItems, type ProgrammeGroup } from './data';
import styles from './programmes.module.css';

const GROUP_IMAGES: Record<string, string> = {
  'Mother & Child Health': '/images/programme-mother-child-health.webp',
  'Communicable Disease Control': '/images/programme-communicable-disease-control.webp',
  'Non-Communicable Disease & Prevention': '/images/programme-non-communicable-disease-prevention.webp',
  'Community Outreach': '/images/programme-community-outreach.webp',
};

const MAX_W = 1800;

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
      data-mg-card
      id={`grp-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`}
      style={{
        scrollMarginTop: 72,
        background: '#ffffff',
        border: '1px solid #E0EDE9',
        borderRadius: 20,
        padding: 0,
        overflow: 'hidden',
        boxShadow: '0 28px 56px -46px rgba(6,80,68,0.45)',
      }}
    >
      <div data-equal-row className={styles.programGrid}>
        <div className={styles.programBody}>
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

export default function ProgrammeGroups({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const toggle = (index: number) => setOpen((prev) => (prev[index] ? {} : { [index]: true }));

  return (
    <>
      <section data-sec="s3" id="programmes" style={{ maxWidth: MAX_W, margin: '0 auto', padding: '34px var(--page-pad) 20px', scrollMarginTop: 52 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 46 }}>
          {programmeGroups.slice(0, 2).map((g) => (
            <ProgramCard key={g.title} group={g} open={open} toggle={toggle} />
          ))}
        </div>
      </section>

      {children}

      <section data-sec="s5" style={{ maxWidth: MAX_W, margin: '0 auto', padding: '24px var(--page-pad) 70px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 46 }}>
          {programmeGroups.slice(2).map((g) => (
            <ProgramCard key={g.title} group={g} open={open} toggle={toggle} />
          ))}
        </div>
      </section>
    </>
  );
}
