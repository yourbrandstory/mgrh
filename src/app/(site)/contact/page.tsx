import Image from 'next/image';
import DeferredMap from './DeferredMap';
import { contactDetails, contactHours, type ContactDetailIcon } from './data';
import { HOSPITAL_TEL } from '../siteChromeShared';
import WhatsAppButton from '../WhatsAppButton';
import styles from './contact.module.css';

function DetailIcon({ kind }: { kind: ContactDetailIcon }) {
  const common = {
    width: 25,
    height: 25,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#0A5F52',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  if (kind === 'location') {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
        <path d="M12 12.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z" />
      </svg>
    );
  }
  if (kind === 'phone') {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a1 1 0 0 1-1 1A16 16 0 0 1 3 5a1 1 0 0 1 1-1Z" />
      </svg>
    );
  }
  if (kind === 'mail') {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M3 5.5h18v13H3z" />
        <path d="M3.5 6.5 12 13l8.5-6.5" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden="true">
      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
      <path d="M3.2 12h17.6" />
      <path d="M12 3a14 14 0 0 1 0 18A14 14 0 0 1 12 3Z" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <div className={styles.page}>
      {/* ===== HERO ===== */}
      <section data-sec="s0" className="sitePageBanner" style={{ position: 'relative', overflow: 'hidden', padding: '60px 0 100px' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, background: 'linear-gradient(100deg, #10A08A 0%, #14A695 34%, #1BAAA8 66%, #2BB2C4 100%)' }} />
        
<div
  style={{
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    overflow: 'hidden',
  }}
>
  <Image
    src="/images/contact-banner.webp"
    width={2000}
    height={857}
    alt=""
    priority
    sizes="100vw"
    style={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'right 35%',
      display: 'block',
    }}
  />
</div>

        <div className="siteBannerOverlay" style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(90deg, rgba(3,96,84,0.70) 0%, rgba(4,110,100,0.60) 38%, rgba(10,140,140,0.26) 68%, rgba(69,184,204,0) 100%)' }} />
        <div data-banner-inner className={styles.heroGrid} style={{ position: 'relative', zIndex: 2, maxWidth: 1800, margin: '0 auto', padding: '0 var(--page-pad)', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(320px, 400px)', gap: 60, alignItems: 'center' }}>
          <div>
            <div className="siteBannerKicker" style={{ display: 'flex', alignItems: 'center', gap: 9, letterSpacing: '0.12em', fontWeight: 500, textTransform: 'uppercase', color: 'rgba(255,255,255,0.74)', marginBottom: 12, flexWrap: 'wrap' }}>
              <span style={{ cursor: 'pointer' }}>Home</span><span style={{ opacity: 0.5 }}>/</span>
              <span style={{ color: 'rgba(255,255,255,0.6)' }}>Contact Us</span>
            </div>
            <div className="siteBannerKicker" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.28)', color: '#EAF7F4', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '7px 15px', borderRadius: 999 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C7EDE6' }} />
              Open Everyday Of The Year
            </div>
            <h1 className="siteBannerTitle" style={{ margin: '0 0 12px', color: '#FFFFFF' }}>Contact <span>Us</span></h1>
            <p className="siteBannerTagline">Have a question, need information about our services, or need help reaching the hospital?</p>
          </div>
          <div className={styles.heroSpacer} />
        </div>
      </section>

      {/* ===== CONTACT DETAILS + PHOTO ===== */}
      <section data-sec="s1" style={{ margin: '0 auto', padding: '56px var(--page-pad) 0' }}>
        <div data-equal-row className={styles.detailsGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 30, alignItems: 'stretch' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, borderBottom: '1px solid #E6ECEA', paddingBottom: 14, marginBottom: 30 }}>
              <span style={{ width: 30, height: 4, borderRadius: 2, background: '#06A88C', flex: 'none' }} />
              <h2 className={styles.exactHeading} style={{ fontWeight: 600, fontSize: 31, margin: 0, color: '#1F3A34' }}>Reach the Hospital</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {contactDetails.map((d) => (
                <div key={d.label} style={{ display: 'grid', gridTemplateColumns: '54px 1fr', gap: 20, alignItems: 'start', padding: '22px 0', borderBottom: '1px solid #F1F5F3' }}>
                  <div style={{ width: 54, height: 54, borderRadius: 12, background: '#E1F3EF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <DetailIcon kind={d.icon} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14.5px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0B7F73', marginBottom: 7 }}>{d.label}</div>
                    {d.label === 'Telephone' ? (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                        <a
                          href={HOSPITAL_TEL}
                          className={`mgButton ${styles.callButton} notranslate`}
                          style={{ background: '#0A8E7B', color: '#ffffff' }}
                        >
                          {d.value}
                        </a>
                        <WhatsAppButton />
                      </div>
                    ) : d.label === 'Email' ? (
                      <a
                        href={`mailto:${d.value}`}
                        className={`${styles.detailValue} notranslate`}
                        style={{ fontSize: 21, lineHeight: 1.55, color: '#23423B', textDecoration: 'none' }}
                      >
                        {d.value}
                      </a>
                    ) : (
                      <div
                        className={`${styles.detailValue}${d.label === 'Website' ? ' notranslate' : ''}`}
                        style={{ fontSize: 21, lineHeight: 1.55, color: '#23423B' }}
                      >
                        {d.value}
                      </div>
                    )}
                    {d.mobile ? (
                      <>
                        <div className={`${styles.detailValue} ${styles.contactRole}`} style={{ lineHeight: 1.55, color: '#23423B' }}>{d.extra}</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginTop: 8 }}>
                          <a
                            href={`tel:${d.mobile.replace(/\s/g, '')}`}
                            className={`${styles.detailValue} ${styles.contactMobile} notranslate`}
                            style={{ lineHeight: 1.55, color: '#23423B' }}
                          >
                            M : {d.mobile}
                          </a>
                          <WhatsAppButton />
                        </div>
                      </>
                    ) : (
                      d.hasExtra ? (
                        <div
                          className={`${styles.detailValue}${d.label === 'Email' ? ' notranslate' : ''}`}
                          style={{ fontSize: 21, lineHeight: 1.55, color: '#23423B' }}
                        >
                          {d.extra}
                        </div>
                      ) : null
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ borderTop: '4px solid #E1332A', overflow: 'hidden', background: '#EEF3F1', aspectRatio: '693/484' }}>
              <Image src="/images/contact-hospital.webp"
                width={1600}
                height={900} alt="The hospital building at Mahabaleshwar" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            loading="lazy"/>
            </div>
            <div style={{ margin: '11px 2px 0', fontSize: 17, color: '#5A6A66' }}>The hospital on Medha Road, Mahabaleshwar</div>

            <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2, background: '#E6EFEC', borderRadius: 14, overflow: 'hidden' }}>
              {contactHours.map((h) => (
                <div key={h.title} style={{ background: '#F4FAF8', padding: '24px 26px' }}>
                  <div style={{ fontWeight: 600, fontSize: 19, color: '#12564C', marginBottom: 6 }}>{h.title}</div>
                  <div style={{ fontSize: 18, lineHeight: 1.5, color: '#4E5F5A' }}>{h.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAP ===== */}
      <section data-sec="s2" id="finding-us" style={{ maxWidth: 1800, margin: '0 auto', padding: '60px var(--page-pad) 64px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, borderBottom: '1px solid #E6ECEA', paddingBottom: 14, marginBottom: 26 }}>
          <span style={{ width: 30, height: 4, borderRadius: 2, background: '#06A88C', flex: 'none' }} />
          <h2 style={{ fontWeight: 600, fontSize: 31, margin: 0, color: '#1F3A34' }}>Finding us</h2>
        </div>
        <p className="mgBodyText" style={{ margin: '0 0 26px', maxWidth: 900 }}>The hospital sits on Medha Road, a short drive from the Mahabaleshwar bus stand, with the campus set back among the trees.</p>
        <DeferredMap />
        <div style={{ marginTop: 18 }}>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Morarji+Gokuldas+Rural+Hospital,+Mahabaleshwar"
            target="_blank"
            rel="noopener noreferrer"
            className={`mgButton ${styles.directionsBtn}`}
            style={{ background: '#06A88C', color: '#FFFFFF', textDecoration: 'none' }}
          >
            Get Directions
          </a>
        </div>
        <div style={{ margin: '12px 2px 0', fontSize: 17, color: '#5A6A66' }}>Mahabaleshwar - Medha Road, District - Satara – 412 806, Maharashtra</div>
      </section>

    </div>
  );
}
