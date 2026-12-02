'use client';

import { useEffect, useState } from 'react';
import styles from './facilities.module.css';

export default function FacilitiesLaunchNotice() {
  const [launchOpen, setLaunchOpen] = useState(false);

  useEffect(() => {
    let timer = 0;
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setLaunchOpen(true), 1500);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', schedule);
    };
  }, []);

  useEffect(() => {
    if (!launchOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLaunchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [launchOpen]);

  if (!launchOpen) return null;

  return (
    <div className={styles.launchNotice}>
      <div className={styles.launchCard} role="status" aria-labelledby="facilities-launch-title">
        <button
          type="button"
          onClick={() => setLaunchOpen(false)}
          aria-label="Close announcement"
          className={styles.launchClose}
        >
          <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <div className={styles.launchBadge}>New departments</div>
        <h2 id="facilities-launch-title" className={styles.launchTitle}>
          Opening Early 2027!
        </h2>
        <p className={styles.launchBody}>
          Two new departments, Dialysis and Ophthalmology, will soon be part of our growing range of healthcare facilities.
        </p>
        <button type="button" onClick={() => setLaunchOpen(false)} className={`mgButton ${styles.launchButton}`}>
          Got it
        </button>
      </div>
    </div>
  );
}
