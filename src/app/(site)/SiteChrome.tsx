'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { openEmergencyPopup } from './emergencyEvent';
import { LANGUAGE_OPTIONS, useLanguage, type SiteLang } from './LanguageProvider';
import styles from './layout.module.css';
import {
  ADDRESS_LINE,
  alertBandPhoneIcon,
  BAND_BG,
  BAND_COLOR,
  BORDER_LINE,
  clockIcon,
  EMAIL_TEXT,
  EMERGENCY,
  EMERGENCY_HELPLINE,
  EMERGENCY_HELPLINE_HREF,
  FONT,
  locationIcon,
  mailIcon,
  NAV_COLOR,
  NAV_LINKS,
  OPD_TIMINGS,
  phoneFilledIcon,
  phoneIcon,
  HOSPITAL_PHONE,
  HOSPITAL_TEL,
  sirenIcon,
} from './siteChromeShared';

function BandShell({
  background,
  color,
  innerStyle,
  children,
}: {
  background: string;
  color: string;
  innerStyle: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div style={{ background, color }}>
      <div className={styles.bandInner} style={innerStyle}>
        <div className={styles.bandMarquee}>
          <div className={styles.bandMarqueeItem}>{children}</div>
          <div className={`${styles.bandMarqueeItem} ${styles.bandMarqueeClone}`} aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function TopBand({ pathname }: { pathname: string }) {
  const baseInner = {
    maxWidth: 1800,
    margin: '0 auto',
    padding: '0 var(--page-pad)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 24,
    flexWrap: 'nowrap',
  } as React.CSSProperties;

  if (pathname === '/emergency') {
    return (
      <BandShell
        background="#E1332A"
        color="#FFFFFF"
        innerStyle={{ ...baseInner, padding: '11px var(--page-pad)', gap: 20, fontSize: '16.5px', fontWeight: 600 }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 11 }}>
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#FFFFFF', animation: 'mgBlink 1.4s ease-in-out infinite' }} />
          Casualty ward open 24 hours · no appointment, no queue, no payment
        </span>
        <a href={EMERGENCY_HELPLINE_HREF} className={styles.bandPhone} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#FFFFFF', fontWeight: 700, textDecoration: 'none' }}>
          {alertBandPhoneIcon}
          {EMERGENCY_HELPLINE}
        </a>
      </BandShell>
    );
  }

  if (pathname === '/contact') {
    return (
      <BandShell background={BAND_BG} color={BAND_COLOR} innerStyle={{ ...baseInner, gap: 24, fontSize: '15.5px' }}>
        <span className={styles.bandLine} style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
          {locationIcon}
          {ADDRESS_LINE}
        </span>
        <div className={styles.bandRight} style={{ display: 'flex', alignItems: 'center', gap: 26, flexWrap: 'wrap' }}>
          <span className={styles.bandLine} style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
            {clockIcon}
            {OPD_TIMINGS}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, color: '#FFFFFF', fontWeight: 600 }}>
            {phoneFilledIcon}
            <a href={HOSPITAL_TEL} className={styles.bandPhone} style={{ color: '#FFFFFF', textDecoration: 'none' }}>{HOSPITAL_PHONE}</a>
          </span>
          <a className={styles.bandSecondary} href="https://www.mgrh-mahabaleshwar.org" style={{ color: '#F0FAFB', textDecoration: 'none' }}>www.mgrh-mahabaleshwar.org</a>
        </div>
      </BandShell>
    );
  }

  const compact = pathname === '/' || pathname === '/support' || pathname === '/programmes' || pathname === '/facilities' || pathname === '/gallery';
  const isFacilities = pathname === '/' || pathname === '/facilities';

  return (
    <BandShell
      background={BAND_BG}
      color={BAND_COLOR}
      innerStyle={{ ...baseInner, fontSize: compact ? '15.5px' : '17.5px' }}
    >
      <div className={styles.bandLeft} style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
        <span className={styles.bandLine} style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
          {locationIcon}
          {ADDRESS_LINE}
        </span>
        <span className={styles.bandLine} style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
          {clockIcon}
          {OPD_TIMINGS}
        </span>
      </div>
      <div className={styles.bandRight} style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, color: '#FFFFFF', fontWeight: 600 }}>
          {isFacilities ? phoneFilledIcon : phoneIcon}
          <a href={HOSPITAL_TEL} className={styles.bandPhone} style={{ color: '#FFFFFF', textDecoration: 'none' }}>{HOSPITAL_PHONE}</a>
        </span>
        <span className={styles.bandSecondary} style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
          {mailIcon}
          <a href={`mailto:${EMAIL_TEXT}`} style={{ color: '#F0FAFB', textDecoration: 'none' }}>{EMAIL_TEXT}</a>
        </span>
      </div>
    </BandShell>
  );
}

function SiteHeader({ pathname, hospitalName }: { pathname: string; hospitalName: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const variantA = pathname === '/emergency' || pathname === '/contact' || pathname === '/';
  const activeColor = variantA ? '#0A8E7B' : '#06A88C';

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1023) setMenuOpen(false);
    };
    // Close the menu as soon as the page behind it is scrolled or swiped.
    const startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 8) setMenuOpen(false);
    };
    const onTouchMove = (e: TouchEvent) => {
      const panel = document.getElementById('site-mobile-nav');
      if (panel && panel.contains(e.target as Node)) return;
      setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      const panel = document.getElementById('site-mobile-nav');
      const target = e.target as Element;
      if (panel && panel.contains(target)) return;
      if (target.closest && target.closest('[aria-controls="site-mobile-nav"]')) return;
      setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const navHref = (href: string) =>
    pathname === '/facilities' && href === '/facilities'
      ? '#emergency'
      : pathname === '/about' && href === '/about'
        ? '#who'
        : href;

  const emergencyStyle: React.CSSProperties = {
    flex: '0 0 auto',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    fontWeight: 700,
    fontSize: 16,
    minHeight: 44,
    marginLeft: variantA ? 14 : 12,
    background: EMERGENCY,
    color: '#FFFFFF',
    padding: '11px 22px',
    border: 'none',
    borderRadius: 999,
    whiteSpace: 'nowrap',
    textDecoration: 'none',
    cursor: 'pointer',
    fontFamily: FONT,
  };
  const emergencyIcon = sirenIcon;

  const isGallery = pathname === '/gallery';

  return (
    <header style={{ position: isGallery ? 'relative' : 'sticky', top: 0, zIndex: 60, background: '#FFFFFF', borderBottom: `1px solid ${variantA ? '#E0EDE9' : BORDER_LINE}` }}>
      <div className={styles.headerRow} style={{ maxWidth: 1800, margin: '0 auto', padding: '14px var(--page-pad)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <Link href="/" className={styles.logoLink} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto', padding: 0, lineHeight: 0 }} aria-label={`${hospitalName} — home`}>
          <Image src="/images/mgrh-logo-tight.webp"
            width={186}
            height={188} alt={hospitalName} className={styles.logo} style={{
  height: 72,
  width: 'auto',
  display: 'block',
}}
            loading="eager"/>
        </Link>
        <nav style={{ flex: '1 1 0%', minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0 }}>
          <div className={`site-nav-scroll ${styles.navLinks}`} style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 0, overflowX: 'auto', scrollbarWidth: 'none' }}>
            {NAV_LINKS.map((item) => {
              const isActive = item.href === pathname;
              return (
                <Link
                  key={item.href}
                  href={navHref(item.href)}
                  className={`${styles.navLink} ${variantA ? 'site-nav-hover-green' : 'site-nav-hover-teal'}`}
                  style={{
                    flex: '0 0 auto',
                    fontWeight: 500,
                    fontSize: 20,
                    padding: '7px 13px',
                    borderRadius: 6,
                    color: isActive ? activeColor : variantA ? '#35514B' : NAV_COLOR,
                    whiteSpace: 'nowrap',
                    textDecoration: 'none',
                  }}
                >
                  {t.nav[item.href] || item.label}
                </Link>
              );
            })}
          </div>
          <label className={styles.langWrap} aria-label={t.language}>
            <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx={12} cy={12} r={9.5} />
              <path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19" />
            </svg>
            <select
              className={styles.langSelect}
              aria-label={t.language}
              value={lang}
              onChange={(event) => setLang(event.target.value as SiteLang)}
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.nativeLabel}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className={`site-emergency-hover mgButton ${styles.emergencyBtn}`}
            onClick={openEmergencyPopup}
            style={emergencyStyle}
          >
            {emergencyIcon} {t.emergency}
          </button>
          <button
            type="button"
            className={styles.menuBtn}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? (
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </nav>
      </div>
      {menuOpen ? (
        <div id="site-mobile-nav" className={styles.mobilePanel}>
          <div className={styles.mobileLangRow} role="group" aria-label={t.language}>
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                className={`${styles.mobileLangBtn} ${lang === opt.code ? styles.mobileLangBtnActive : ''}`}
                aria-pressed={lang === opt.code}
                onClick={() => setLang(opt.code)}
              >
                {opt.nativeLabel}
              </button>
            ))}
          </div>
          {NAV_LINKS.map((item) => {
            const isActive = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={navHref(item.href)}
                className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {t.nav[item.href] || item.label}
              </Link>
            );
          })}
        </div>
      ) : null}
    </header>
  );
}

export default function SiteChrome({ hospitalName }: { hospitalName: string }) {
  const pathname = usePathname();

  return (
    <>
      <TopBand pathname={pathname} />
      <SiteHeader pathname={pathname} hospitalName={hospitalName} />
    </>
  );
}
