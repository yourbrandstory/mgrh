'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import EmergencyPopup from './EmergencyPopup';
import { openEmergencyPopup } from './emergencyEvent';
import { useLanguage } from './LanguageProvider';
import styles from './layout.module.css';
import {
  CONTACT_PERSON_TEL,
  HOSPITAL_TEL,
  phoneIcon,
  sirenIcon,
} from './siteChromeShared';

type FabItem = {
  label: string;
  href: string;
  icon?: React.ReactNode;
  emergency?: boolean;
};

const routeFabItems: Record<string, { title: string; items: FabItem[] }> = {
  '/about': {
    title: 'Menu',
    items: [
      { label: 'Who We Are', href: '/about#who' },
      { label: 'Our History', href: '/about#history' },
      { label: 'Our Vision and Mission', href: '/about#vision' },
      { label: 'Why Choose Us', href: '/about#why' },
      { label: 'Where We Are', href: '/about#location' },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/facilities': {
    title: 'Menu',
    items: [
      { label: 'Emergency & Critical Care', href: '/facilities#emergency' },
      { label: 'Consultation & Clinics', href: '/facilities#consult' },
      { label: 'Diagnostics', href: '/facilities#diagnostics' },
      { label: 'Surgery', href: '/facilities#surgery' },
      { label: 'Maternity & Child Care', href: '/facilities#mother' },
      { label: 'Wards & Support Facilities', href: '/facilities#wards' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/gallery': {
    title: 'Menu',
    items: [
      { label: 'The Hospital', href: '/gallery#gallery-hospital' },
      { label: 'Services', href: '/gallery#gallery-services' },
      { label: 'Our Donors', href: '/gallery#gallery-our-donors' },
      { label: 'Staff & Residences', href: '/gallery#gallery-staff-residences' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/doctors': {
    title: 'Menu',
    items: [
      { label: 'Our Medical Team', href: '/doctors#team' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/programmes': {
    title: 'Menu',
    items: [
      { label: 'Programmes and Community Service', href: '/programmes#programmes' },
      { label: 'Mother & Child Health', href: '/programmes#grp-mother-child-health' },
      { label: 'Communicable Disease Control', href: '/programmes#grp-communicable-disease-control' },
      { label: 'Non-Communicable Disease & Prevention', href: '/programmes#grp-non-communicable-disease-prevention' },
      { label: 'Community Outreach', href: '/programmes#grp-community-outreach' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/support': {
    title: 'Menu',
    items: [
      { label: 'Why We Need You', href: '/support#why' },
      { label: 'Make A Donation', href: '/support#donate' },
      { label: 'Where Your Support Helps', href: '/support#helps' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/contact': {
    title: 'Menu',
    items: [
      { label: 'Reach the Hospital', href: '/contact#reach' },
      { label: 'Finding Us', href: '/contact#finding-us' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Talk to the contact person', href: CONTACT_PERSON_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
};

export default function MobileMenu() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const items = routeFabItems[pathname];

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

  // Close the menu only when the PAGE itself scrolls (not carousels/galleries
  // that auto-scroll sideways), and only after a real scroll of 12px or more.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const startY = window.scrollY;

    const onPageScroll = () => {
      if (Math.abs(window.scrollY - startY) > 12) setMobileMenuOpen(false);
    };

    const onTouchMove = (e: TouchEvent) => {
      const panel = panelRef.current;
      if (panel && panel.contains(e.target as Node)) return;
      if (Math.abs(window.scrollY - startY) > 12) setMobileMenuOpen(false);
    };

    window.addEventListener('scroll', onPageScroll, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onPageScroll);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [mobileMenuOpen]);

  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);

  // No floating menu on the Home page (or any page without a list) —
  // keep only the Emergency pop-up so the header Emergency button still works.
  if (!items) {
    return <EmergencyPopup />;
  }

  const renderItem = (item: FabItem) => {
    const external = item.href.startsWith('tel:') || item.href.startsWith('mailto:') || item.href.startsWith('http');
    const content = (
      <>
        {item.icon}
        <span>{item.label}</span>
      </>
    );
    if (item.emergency) {
      return (
        <button
          key={`emergency-${item.label}`}
          type="button"
          className={styles.mobileFabEmergency}
          onClick={() => {
            closeMenu();
            openEmergencyPopup();
          }}
        >
          {item.icon} {t.emergency}
        </button>
      );
    }
    return external ? (
      <a key={`${item.label}-${item.href}`} href={item.href} className={styles.mobileFabLink} onClick={closeMenu}>
        {content}
      </a>
    ) : (
      <Link key={`${item.label}-${item.href}`} href={item.href} className={styles.mobileFabLink} onClick={closeMenu}>
        {content}
      </Link>
    );
  };

  return (
    <>
      <div className={styles.mobileFab}>
        {mobileMenuOpen ? (
          <div className={styles.mobileFabPanel} id="site-floating-menu" ref={panelRef}>
            <div className={styles.mobileFabGroupTitle}>{t.menu}</div>
            {items.items.map(renderItem)}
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