import Link from 'next/link';
import { navItems, settings } from '@/data/siteContent';
import GlobalReveal from './GlobalReveal';
import GTranslate from './GTranslate';
import HashAnchorFix from './HashAnchorFix';
import LanguageProvider from './LanguageProvider';
import LoadingScreen from './LoadingScreen';
import SmoothScroll from './SmoothScroll';
import styles from './layout.module.css';
import MobileMenu from './MobileMenu';
import ProgrammesLabel from './ProgrammesLabel';
import SiteChrome from './SiteChrome';
import { FONT, FOOTER_COLOR, FOOTER_GRADIENT, INK } from './siteChromeShared';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const visibleNavItems = navItems.filter((item) => item.href !== '/events');

  return (
    <LanguageProvider>
      <div style={{ fontFamily: FONT, color: INK, background: '#FFFFFF', minHeight: '100vh' }}>
        <LoadingScreen />
        <SiteChrome hospitalName={settings.hospital_name} />

        <main>{children}</main>

        <footer style={{ position: 'relative', background: FOOTER_GRADIENT, color: FOOTER_COLOR }}>
          <div className={styles.footerInner} style={{ position: 'relative', zIndex: 2, maxWidth: 1800, margin: '0 auto', padding: '72px var(--page-pad) 0' }}>
            <div className={styles.footerGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 44, paddingBottom: 44 }}>
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/mgrh-logo-white.webp"
                  alt={settings.hospital_name}
                  className={`${styles.footerLogo} notranslate`}
                  width={120}
                  height={114}
                  loading="lazy"
                  style={{ display: 'block', width: 120, height: 'auto', marginBottom: 20 }}
                />
                <p style={{ margin: '0 0 18px 0', fontSize: '18.5px', lineHeight: 1.6, color: '#EAF7F4', maxWidth: 420 }}>{settings.footer_description}</p>
                <p style={{ margin: 0, fontSize: '18.5px', lineHeight: 1.6, color: '#EAF7F4' }}>{settings.footer_free_note}</p>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C7EDE6', marginBottom: 16 }}>Find us</div>
                <div style={{ fontSize: '18.5px', lineHeight: 1.6, color: '#EAF7F4', marginBottom: 14 }}>{settings.address_line1}<br />{settings.address_line2}<br />{settings.address_line3}</div>
                <Link href="/contact#finding-us" className={styles.footerLink} style={{ fontSize: 18, fontWeight: 600, color: '#FFFFFF', textDecoration: 'underline', textUnderlineOffset: 4 }}>Get Directions</Link>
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
                    <Link key={item.href} href={item.href} className={styles.footerLink} style={{ fontSize: '18.5px', color: '#EAF7F4', textDecoration: 'none' }}>
                      {item.href === '/programmes' ? <ProgrammesLabel /> : item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ borderTop: `1px solid rgba(255, 255, 255, 0.3)`, padding: '20px 0 26px', display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', fontSize: 17, color: '#D3EDE8' }}>
              <span>© {new Date().getFullYear()} {settings.hospital_name}, {settings.town}</span>
              <span className={styles.footerCredit}>
                Made with <span aria-label="love" role="img">❤️</span> by{' '}
                <a
                  href="https://www.yourbrandsstory.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerCreditLink}
                >
                  Your Brand&rsquo;s Story
                </a>
              </span>
              <a href={`mailto:${settings.email}`} className={`${styles.footerMail} notranslate`} style={{ color: '#D3EDE8', textDecoration: 'none' }}>{settings.email}</a>
            </div>
          </div>
        </footer>

        <GTranslate />
        <MobileMenu />
        <GlobalReveal />
        <HashAnchorFix />
        <SmoothScroll />
      </div>
    </LanguageProvider>
  );
}
