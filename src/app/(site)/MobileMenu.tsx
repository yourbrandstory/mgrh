'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import EmergencyPopup from './EmergencyPopup';
import { openEmergencyPopup } from './emergencyEvent';
import styles from './layout.module.css';
import {
  CONTACT_PERSON_TEL,
  emergencyMenuIcon,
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
  '/': {
    title: 'Quick links',
    items: [
      { label: 'Our departments', href: '/facilities' },
      { label: 'Find a doctor', href: '/doctors' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/about': {
    title: 'On this page',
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
    title: 'On this page',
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
  '/doctors': {
    title: 'Quick links',
    items: [
      { label: 'Our Medical Team', href: '/doctors#team' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/programmes': {
    title: 'On this page',
    items: [
      { label: 'Mother & Child Health', href: '/programmes#grp-mother-child-health' },
      { label: 'Communicable Disease Control', href: '/programmes#grp-communicable-disease-control' },
      { label: 'Non-Communicable Disease & Prevention', href: '/programmes#grp-non-communicable-disease-prevention' },
      { label: 'Community Outreach', href: '/programmes#grp-community-outreach' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/support': {
    title: 'Quick links',
    items: [
      { label: 'Make a donation', href: '/support#donate' },
      { label: 'Volunteer', href: '/support#volunteer' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/contact': {
    title: 'Quick links',
    items: [
      { label: 'Finding us', href: '/contact#finding-us' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Talk to the contact person', href: CONTACT_PERSON_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/events': {
    title: 'Quick links',
    items: [
      { label: 'Upcoming events', href: '/events' },
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
  '/emergency': {
    title: 'Quick links',
    items: [
      { label: 'Call the hospital', href: HOSPITAL_TEL, icon: phoneIcon },
      { label: 'Emergency', href: '', icon: sirenIcon, emergency: true },
    ],
  },
};

export default function MobileMenu() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const items = routeFabItems[pathname] ?? routeFabItems['/'];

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
      if (panel && panel.contains(e.target as Node)) return; // scrolling inside the menu
      if (Math.abs(window.scrollY - startY) > 12) setMobileMenuOpen(false);
    };

    // No capture flag: this only fires for the page (window) scroll,
    // not for horizontal scrolling inside carousels.
    window.addEventListener('scroll', onPageScroll, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onPageScroll);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [mobileMenuOpen]);

  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);

  const renderItem = (item: FabItem) => {
    const external = item.href.startsWith('tel:') || item.href.startsWith('mailto:') || item.href.startsWith('http');
    const onClick = () => closeMenu();
    const content = (
      <>
        {item.icon}
        <span>{item.label}</span>
      </>
    );
    if (item.emergency) {
      return (
        <button
          key={item.href}
          type="button"
          className={styles.mobileFabEmergency}
          onClick={() => {
            closeMenu();
            openEmergencyPopup();
          }}
        >
          {item.icon} {item.label}
        </button>
      );
    }
    return external ? (
      <a key={item.href} href={item.href} className={styles.mobileFabLink} onClick={onClick}>
        {content}
      </a>
    ) : (
      <Link key={item.href} href={item.href} className={styles.mobileFabLink} onClick={onClick}>
        {content}
      </Link>
    );
  };

  return (
    <>
      <div className={styles.mobileFab}>
        {mobileMenuOpen ? (
          <div className={styles.mobileFabPanel} id="site-floating-menu" ref={panelRef}>
            <div className={styles.mobileFabGroupTitle}>{items.title}</div>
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
