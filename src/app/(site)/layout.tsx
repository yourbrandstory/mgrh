'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSiteContent } from '@/hooks/useSiteContent';
import { aboutSections } from './about/data';
import EmergencyPopup from './EmergencyPopup';
import { openEmergencyPopup } from './emergencyEvent';
import { fallbackGroups } from './facilities/data';
import { programmeGroups } from './programmes/data';
import styles from './layout.module.css';

const FONT = `var(--font-dm-sans), 'DM Sans', sans-serif`;

const BAND_BG = '#2AA5AE';
const BAND_COLOR = '#E4F5F6';
const BORDER_LINE = '#E6ECEA';
const INK = '#16413A';
const NAV_COLOR = '#3A4744';
const EMERGENCY = '#E1332A';
const FOOTER_GRADIENT =
  'linear-gradient(122deg, rgb(5, 145, 125) 0%, rgb(9, 144, 153) 55%, rgb(47, 169, 191) 100%)';
const FOOTER_COLOR = '#DCEDEA';
const EMERGENCY_HELPLINE = '+91 21682 60247';
const EMERGENCY_HELPLINE_HREF = 'tel:+912168260247';

const programmeSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const locationIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#CFEDEF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx={12} cy={10} r={2.6} />
  </svg>
);

const clockIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#CFEDEF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx={12} cy={12} r={9} />
    <path d="M12 7.5V12l3.4 2" />
  </svg>
);

const phoneIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#CFEDEF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a1 1 0 0 1-1 1A16 16 0 0 1 3 5a1 1 0 0 1 1-1Z" />
  </svg>
);

const mailIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#CFEDEF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x={3} y={5} width={18} height={14} rx={2} />
    <path d="M3.5 6.5 12 13l8.5-6.5" />
  </svg>
);

const alertIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
    <circle cx={12} cy={12} r={9.5} />
    <path d="M12 7.5v6M12 16.6v.4" />
  </svg>
);

const emergencyMenuIcon = (
  <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="#9e2018" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
    <circle cx={12} cy={12} r={9.5} />
    <path d="M12 7.5v6M12 16.6v.4" />
  </svg>
);

const phoneFilledIcon = (
  <svg width={17} height={17} viewBox="0 0 24 24" fill="#CFEDEF" aria-hidden="true">
    <path d="M6.6 2.2c.5-.1 1 .2 1.1.7l1.1 4.6c.1.4-.1.9-.5 1.1L6.4 9.8a13.5 13.5 0 0 0 7.8 7.8l1.2-1.9c.2-.4.7-.6 1.1-.5l4.6 1.1c.5.1.8.6.7 1.1-.5 2.6-2.8 4.4-5.4 4.3C9.1 21.3 2.7 14.9 2.3 7.6 2.2 5 4 2.7 6.6 2.2Z" />
  </svg>
);

const alertBandPhoneIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
    <path d="M6.6 2.2c.5-.1 1 .2 1.1.7l1.1 4.6c.1.4-.1.9-.5 1.1L6.4 9.8a13.5 13.5 0 0 0 7.8 7.8l1.2-1.9c.2-.4.7-.6 1.1-.5l4.6 1.1c.5.1.8.6.7 1.1-.5 2.6-2.8 4.4-5.4 4.3C9.1 21.3 2.7 14.9 2.3 7.6 2.2 5 4 2.7 6.6 2.2Z" />
  </svg>
);

const ADDRESS_LINE = 'Mahabaleshwar - Medha Road, District - Satara – 412 806, Maharashtra';
const PHONE_TEXT = '+91 21682 60247';
const PHONE_HREF = 'tel:+912168260247';
const EMAIL_TEXT = 'info@mgrh-mahabaleshwar.org';
const OPD_SHORT = 'OPD 9:00 – 17:00 · Casualty open 24 hours';
const OPD_CONTACT = 'OPD 09:00 a.m. to 01:00 p.m. and 04:00 p.m. to 06:00 p.m. · Casualty open 24 hours';
const OPD_ABOUT = 'OPD time 09:00 am - 01:00 pm and 04:00 pm -06:00 pm';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Doctors', href: '/doctors' },
  { label: 'Programmes', href: '/programmes' },
  { label: 'Support Us', href: '/support' },
  { label: 'Contact', href: '/contact' },
];

const SECTION_LINKS = [
  { label: 'Home · top', href: '/#top' },
  ...aboutSections.map((s) => ({ label: `About · ${s.label}`, href: `/about${s.href}` })),
  ...fallbackGroups.map((g) => ({ label: `Facilities · ${g.title}`, href: `/facilities#${g.id}` })),
  { label: 'Doctors · our team', href: '/doctors#team' },
  { label: 'Programmes · all', href: '/programmes#programmes' },
  ...programmeGroups.map((g) => ({
    label: `Programmes · ${g.title}`,
    href: `/programmes#${programmeSlug(g.title)}`,
  })),
  { label: 'Support · donate', href: '/support#donate' },
  { label: 'Support · volunteer', href: '/support#volunteer' },
];

const FOOTER_CURVE_COLORS: Record<string, string> = {
  '/': '#FFFFFF',
  '/about': '#FFFFFF',
  '/facilities': '#F7FBFA',
  '/doctors': '#F7FBFA',
  '/programmes': '#FFFFFF',
  '/support': '#F7FBFA',
  '/contact': '#FFFFFF',
  '/events': '#FFFFFF',
  '/emergency': '#FFFFFF',
};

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
            {OPD_CONTACT}
          </span>
          <a className={styles.bandSecondary} href="https://www.mgrh-mahabaleshwar.org" style={{ color: '#F0FAFB', textDecoration: 'none' }}>www.mgrh-mahabaleshwar.org</a>
        </div>
      </BandShell>
    );
  }

  const compact = pathname === '/' || pathname === '/support' || pathname === '/programmes' || pathname === '/facilities';
  const isFacilities = pathname === '/' || pathname === '/facilities';
  const opd = pathname === '/about' ? OPD_ABOUT : OPD_SHORT;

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
          {opd}
        </span>
      </div>
      <div className={styles.bandRight} style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, color: '#FFFFFF', fontWeight: 600 }}>
          {isFacilities ? phoneFilledIcon : phoneIcon}
          <a href={PHONE_HREF} className={styles.bandPhone} style={{ color: '#FFFFFF', textDecoration: 'none' }}>{PHONE_TEXT}</a>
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
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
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
    gap: 8,
    fontWeight: 700,
    fontSize: 18,
    marginLeft: variantA ? 14 : 12,
    background: EMERGENCY,
    color: '#FFFFFF',
    padding: '9px 16px',
    border: 'none',
    borderRadius: 6,
    whiteSpace: 'nowrap',
    textDecoration: 'none',
    cursor: 'pointer',
    fontFamily: FONT,
  };
  const emergencyIcon = alertBandPhoneIcon;

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 60, background: '#FFFFFF', borderBottom: `1px solid ${variantA ? '#E0EDE9' : BORDER_LINE}` }}>
      <div className={styles.headerRow} style={{ maxWidth: 1800, margin: '0 auto', padding: '8px var(--page-pad)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <Link href="/" className={styles.logoLink} style={{ display: 'block', flex: '0 0 auto' }} aria-label={`${hospitalName} — home`}>
          <Image src="/images/mgrh-logo.webp"
            width={250}
            height={220} alt={hospitalName} className={styles.logo} style={{ height: 84, width: 'auto', display: 'block' }}
            priority/>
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
                  {item.label}
                </Link>
              );
            })}
          </div>
          <button
            type="button"
            className={`site-emergency-hover ${styles.emergencyBtn}`}
            onClick={openEmergencyPopup}
            style={emergencyStyle}
          >
            {emergencyIcon} Emergency
          </button>
          <button
            type="button"
            className={styles.menuBtn}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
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
          {NAV_LINKS.map((item) => {
            const isActive = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={navHref(item.href)}
                className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <a href={PHONE_HREF} className={styles.mobilePhone}>
            {alertBandPhoneIcon}
            {PHONE_TEXT}
          </a>
        </div>
      ) : null}
    </header>
  );
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { settings, navItems } = useSiteContent();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const footerCurveColor = FOOTER_CURVE_COLORS[pathname] || '#FFFFFF';
  const visibleNavItems = navItems.filter((item) => item.href !== '/events');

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

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const root = document.documentElement;
    root.classList.add('mg-scroll-ready');
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('main section')).filter(
      (el, index) => index > 0 && !el.hasAttribute('data-sec') && !el.hasAttribute('data-mg-reveal'),
    );
    nodes.forEach((el, index) => {
      el.setAttribute('data-mg-reveal', '');
      el.style.setProperty('--mg-reveal-delay', `${Math.min(index, 5) * 45}ms`);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('mg-revealed');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    nodes.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div style={{ fontFamily: FONT, color: INK, background: '#FFFFFF', minHeight: '100vh' }}>
      <TopBand pathname={pathname} />
      <SiteHeader pathname={pathname} hospitalName={settings.hospital_name} />

      <main>{children}</main>

      <footer style={{ position: 'relative', background: FOOTER_GRADIENT, color: FOOTER_COLOR }}>
        <div
          className={styles.footerCurve}
          style={{
            position: 'absolute',
            top: -1,
            left: 0,
            width: '100%',
            height: 110,
            background: footerCurveColor,
            clipPath: 'ellipse(130% 100% at 50% 0%)',
            zIndex: 1,
          }}
          aria-hidden="true"
        />
        <div className={styles.footerInner} style={{ position: 'relative', zIndex: 2, maxWidth: 1800, margin: '0 auto', padding: '118px var(--page-pad) 0' }}>
          <div className={styles.footerGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 44, paddingBottom: 44 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 26, lineHeight: 1.25, color: '#FFFFFF', marginBottom: 12 }}>{settings.hospital_name}</div>
              <p style={{ margin: '0 0 18px 0', fontSize: '18.5px', lineHeight: 1.6, color: '#EAF7F4', maxWidth: 420 }}>{settings.footer_description}</p>
              <p style={{ margin: 0, fontSize: '18.5px', lineHeight: 1.6, color: '#EAF7F4' }}>{settings.footer_free_note}</p>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C7EDE6', marginBottom: 16 }}>Find us</div>
              <div style={{ fontSize: '18.5px', lineHeight: 1.6, color: '#EAF7F4', marginBottom: 14 }}>{settings.address_line1}<br />{settings.address_line2}<br />{settings.address_line3}</div>
              <Link href="/contact" className={styles.footerLink} style={{ fontSize: 18, fontWeight: 600, color: '#FFFFFF', textDecoration: 'underline', textUnderlineOffset: 4 }}>Get directions</Link>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C7EDE6', marginBottom: 16 }}>Opening hours</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '18.5px', lineHeight: 1.5, color: '#EAF7F4' }}>
                <div><span style={{ fontWeight: 600, color: '#FFFFFF' }}>OPD</span><br />{settings.opd_hours_morning}<br />{settings.opd_hours_evening}</div>
                <div><span style={{ fontWeight: 600, color: '#FFFFFF' }}>Casualty</span><br />{settings.casualty_hours}</div>
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C7EDE6', marginBottom: 16 }}>Explore</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {visibleNavItems.slice(1).map((item) => (
                  <Link key={item.href} href={item.href} className={styles.footerLink} style={{ fontSize: '18.5px', color: '#EAF7F4', textDecoration: 'none' }}>{item.label}</Link>
                ))}
              </div>
            </div>
          </div>

          <div style={{ borderTop: `1px solid rgba(255, 255, 255, 0.3)`, padding: '20px 0 26px', display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', fontSize: 17, color: '#D3EDE8' }}>
            <span>© {new Date().getFullYear()} {settings.hospital_name}, {settings.town}</span>
            <a href={`mailto:${settings.email}`} className={styles.footerMail} style={{ color: '#D3EDE8', textDecoration: 'none' }}>{settings.email}</a>
          </div>
        </div>
      </footer>

      {pathname !== '/' ? (
        <div className={styles.fab} style={{ position: 'fixed', right: 30, bottom: 30, zIndex: 90, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 14 }}>
          <button
            type="button"
            aria-expanded={false}
            aria-label="Browse this page"
            className={styles.fabBtn}
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              border: 'none',
              cursor: 'pointer',
              background: EMERGENCY,
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `rgba(225, 51, 42, 0.6) 0px 16px 34px -10px`,
              fontFamily: FONT,
            }}
          >
            <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 21V9.4a1 1 0 0 1 .55-.9L11.5 5a1 1 0 0 1 .9 0l7.05 3.5a1 1 0 0 1 .55.9V21" />
              <path d="M2.5 21h19" />
              <path d="M12 9.6v5.2M9.4 12.2h5.2" strokeWidth={2.1} />
              <path d="M9.6 21v-3.1h4.8V21" />
            </svg>
          </button>
        </div>
      ) : null}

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
    </div>
  );
}
