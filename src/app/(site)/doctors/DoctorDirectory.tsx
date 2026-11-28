'use client';

import { useState } from 'react';
import type { DoctorItem } from './data';
import styles from './doctors.module.css';

export default function DoctorDirectory({
  doctors,
  filters,
}: {
  doctors: DoctorItem[];
  filters: string[];
}) {
  const [filter, setFilter] = useState('All doctors');
  const shown = filter === 'All doctors' ? doctors : doctors.filter((d) => d.speciality === filter);

  return (
    <>
      {/* ===== FILTERS ===== */}
      <section data-sec="s3" style={{ maxWidth: 1800, margin: '0 auto', padding: '22px var(--page-pad) 0' }}>
        <div className={styles.filterRow} style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {filters.map((label) => {
            const on = label === filter;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setFilter(label)}
                className={`mgButton ${styles.filter}`}
                style={{
                  border: `1px solid ${on ? '#06A88C' : '#D2E8E3'}`,
                  background: on ? '#06A88C' : '#ffffff',
                  color: on ? '#ffffff' : '#1F3A34',
                  fontWeight: 500,
                  transition: 'background 0.25s ease, border-color 0.25s ease, color 0.25s ease',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      {/* ===== DOCTOR CARDS ===== */}
      <section data-sec="s4" id="team" style={{ maxWidth: 1800, margin: '0 auto', padding: '28px var(--page-pad) 20px', scrollMarginTop: 52 }}>
        <div
          data-equal-row
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(400px, 100%), 1fr))',
            gap: 26,
            alignItems: 'start',
          }}
        >
          {shown.map((d) => (
            <div
              key={`${d.name}-${d.role}`}
              data-mg-card
              className={styles.card}
              style={{
                background: '#ffffff',
                border: '1px solid #E6ECEA',
                borderRadius: 12,
                overflow: 'hidden',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', padding: '26px 28px 28px' }}>
                {d.imageUrl ? (
                  <img
                    src={d.imageUrl}
                    alt={d.imageAlt || d.name}
                    width={146}
                    height={146}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: 146,
                      height: 146,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      display: 'block',
                      marginBottom: 18,
                      border: '1px solid #E6ECEA',
                    }}
                  />
                ) : null}
                <div>
                  <h3
                    style={{
                      fontWeight: 600,
                      fontSize: 24,
                      lineHeight: 1.26,
                      margin: '0 0 6px',
                      color: '#12564C',
                      overflowWrap: 'break-word',
                    }}
                  >
                    {d.name}
                  </h3>
                  <div style={{ fontSize: 19, fontWeight: 600, color: '#0A5F52' }}>{d.role}</div>
                  <div style={{ fontSize: 17.5, color: '#7A8C87', marginTop: 3 }}>{d.qualification}</div>
                  <div
                    style={{
                      marginTop: 18,
                      paddingTop: 15,
                      borderTop: '1px solid #F1F5F3',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      fontSize: 18,
                      color: '#5A6A66',
                    }}
                  >
                    <span>{d.hours}</span>
                    <span>{d.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
