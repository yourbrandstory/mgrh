'use client';

import styles from './facilities.module.css';

export default function FacilitiesBackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={styles.toTop}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        background: '#ffffff',
        border: '1px solid #CBE6DF',
        color: '#0A5F52',
        fontFamily: 'inherit',
        fontWeight: 600,
        fontSize: 16,
        padding: '10px 18px',
        borderRadius: '999px',
        cursor: 'pointer',
        transition: 'background 0.25s ease, border-color 0.25s ease',
      }}
    >
      <svg
        width={15}
        height={15}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#0A5F52"
        strokeWidth={2.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19V5.5M5.5 12 12 5.5 18.5 12" />
      </svg>
      Back to top
    </button>
  );
}
