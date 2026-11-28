'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import EmergencyPopup from './EmergencyPopup';
import { openEmergencyPopup } from './emergencyEvent';
import styles from './layout.module.css';
import { emergencyMenuIcon, NAV_LINKS, SECTION_LINKS } from './siteChromeShared';

export default function MobileMenu() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  return (
    <>
      <div className={styles.mobileFab}>
        {mobileMenuOpen ? (
          <div className={styles.mobileFabPanel} id="site-floating-menu">
            <div className={styles.mobileFabGroupTitle}>Pages</div>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href === pathname ? `${item.href}#top` : item.href}
                className={styles.mobileFabLink}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <button type="button" className={styles.mobileFabEmergency} onClick={() => {
              setMobileMenuOpen(false);
              openEmergencyPopup();
            }}>
              {emergencyMenuIcon} Emergency
            </button>
            <div className={styles.mobileFabGroupTitle}>Sections</div>
            {SECTION_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.mobileFabLink}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        ) : null}
        <button
          type="button"
          className={styles.mobileFabBtn}
          aria-label={mobileMenuOpen ? 'Close site menu' : 'Open site menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="site-floating-menu"
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          {mobileMenuOpen ? (
            <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      <EmergencyPopup />
    </>
  );
}
