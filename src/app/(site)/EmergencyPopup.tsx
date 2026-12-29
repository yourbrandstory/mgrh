'use client';

import { useEffect, useState } from 'react';
import { emergencyPoints } from './contact/data';
import { OPEN_EMERGENCY_EVENT } from './emergencyEvent';
import { HOSPITAL_PHONE, HOSPITAL_TEL } from './siteChromeShared';
import styles from './EmergencyPopup.module.css';

export default function EmergencyPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener(OPEN_EMERGENCY_EVENT, onOpen);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(OPEN_EMERGENCY_EVENT, onOpen);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      onClick={() => setOpen(false)}
      className={styles.overlay}
      role="presentation"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label="Emergency information"
      >
        <div className={styles.ribbon}>In a serious emergency</div>
        <div className={styles.header}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className={styles.alertIconWrap}>
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
                <circle cx={12} cy={12} r={9.5} />
                <path d="M12 7v6.4M12 16.6v.4" />
              </svg>
            </span>
            <div>
              <div className={styles.heading}>Emergency</div>
              <div className={styles.subheading}>Casualty ward open 24 hours</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className={styles.close}
          >
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.4} strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className={styles.body}>
          <p className={styles.intro}>In a serious emergency, come straight to the casualty ward — no appointment, no queue, no payment. Intensive care and both operation theatres are on the same floor.</p>
          <div className={styles.points}>
            {emergencyPoints.map((point) => (
              <div key={point} className={styles.point}>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#0A8E7B" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />
                </svg>
                <span>{point}</span>
              </div>
            ))}
          </div>
          <div className={styles.footerRow}>
            <a href={HOSPITAL_TEL} className={`mgButton ${styles.helpButton} notranslate`}>{HOSPITAL_PHONE}</a>
            <span className={styles.address}>Mahabaleshwar - Medha Road, Satara – 412 806</span>
          </div>
        </div>
      </div>
    </div>
  );
}
