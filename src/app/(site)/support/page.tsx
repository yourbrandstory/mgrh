import Image from 'next/image';
import SupportUsReveal from '@/components/SupportUsReveal';
import { giveWays, roles } from './data';
import { HOSPITAL_PHONE, HOSPITAL_TEL } from '../siteChromeShared';
import styles from './support.module.css';

export default function SupportPage() {
  return (
    <div className={styles.page}>
      {/* ===== HERO ===== */}
      <section data-sec="s0" className="sitePageBanner" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, background: 'linear-gradient(100deg, #10A08A 0%, #14A695 34%, #1BAAA8 66%, #2BB2C4 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, overflow: 'hidden' }}>
          <Image src="/images/support-hero.webp"
            width={1024}
            height={1024} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 68%', display: 'block' }}
            priority/>
        </div>
        <div className="siteBannerOverlay" style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(90deg, rgba(3,96,84,0.70) 0%, rgba(4,110,100,0.60) 38%, rgba(10,140,140,0.26) 68%, rgba(69,184,204,0) 100%)' }} />
        <div style={{ position: 'absolute', zIndex: 2, right: -120, top: -160, width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 68%)', animation: 'mgBloom 18s ease-in-out infinite' }} />

        <div data-banner-inner className={styles.heroInner} style={{ position: 'relative', zIndex: 4, maxWidth: 1800, margin: '0 auto', padding: '0 var(--page-pad)' }}>
          <div className={styles.heroGrid} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(320px, 400px)', gap: 56, alignItems: 'end' }}>
            <div style={{ maxWidth: 720 }}>
              <div className="siteBannerKicker" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.28)', color: '#EAF7F4', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '7px 15px', borderRadius: 999 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C7EDE6' }} />
                Donate · Volunteer · Partner
              </div>
              <div className="siteBannerKicker" style={{ display: 'flex', alignItems: 'center', gap: 9, letterSpacing: '0.12em', fontWeight: 500, textTransform: 'uppercase', color: 'rgba(255,255,255,0.72)', marginBottom: 12, flexWrap: 'wrap' }}>
                <span style={{ cursor: 'pointer' }}>Home</span><span style={{ opacity: 0.5 }}>/</span>
                <span style={{ color: 'rgba(255,255,255,0.6)' }}>Support Us</span>
              </div>
              <h1 className="siteBannerTitle" style={{ margin: '0 0 12px', color: '#FFFFFF' }}>Support <span>Us</span></h1>
              <p className="siteBannerTagline">
                Every consultation, test and medicine here is free of charge.
                <br />
                That is possible because of donors, volunteers and partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INTRODUCTION ===== */}
      <SupportUsReveal dataSec="s1" style={{ maxWidth: 1800, margin: '0 auto', padding: '46px var(--page-pad) 6px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, borderBottom: '1px solid #E6ECEA', paddingBottom: 14, marginBottom: 26 }}>
          <span data-support-eyebrow style={{ width: 30, height: 4, borderRadius: 2, background: '#06A88C', flex: 'none' }} />
          <h2 data-support-heading style={{ fontWeight: 600, fontSize: 31, margin: 0, color: '#1F3A34' }}>Why We Need You</h2>
        </div>
        <div className={styles.introGrid} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)', gap: 56, alignItems: 'stretch' }}>
          <div>
            <p
              className="mgKeepParagraph"
              style={{
                fontWeight: 500,
                fontSize: 42,
                lineHeight: 1.08,
                letterSpacing: '-0.028em',
                color: '#0B4F45',
                margin: '0 0 22px',
                maxWidth: 720,
                textWrap: 'balance',
              }}
            >
              Free For Every Patient <span style={{ fontWeight: 700 }}>Since 1914</span>
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 900 }}>
              <p className="mgBodyText" style={{ margin: 0 }}>Your support helps us continue providing free and quality healthcare to people in Mahabaleshwar and the surrounding rural areas. Your contribution can help us improve hospital facilities, purchase essential medical equipment and medicines, support healthcare camps, and reach more people in need.</p>
              <p className="mgBodyText" style={{ margin: 0 }}>Together, we can strengthen rural healthcare and make a lasting difference in our community.</p>
            </div>
          </div>
          <div className={styles.introImageWrap}>
            <Image
              src="/images/campus-aerial.webp"
              width={1600}
              height={900}
              alt="The hospital campus at Mahabaleshwar, seen from above"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              loading="lazy"
            />
          </div>
        </div>
      </SupportUsReveal>

      {/* ===== DONATE ===== */}
      <SupportUsReveal dataSec="s2" id="donate" style={{ maxWidth: 1800, margin: '0 auto', padding: '46px var(--page-pad) 10px', scrollMarginTop: 62 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, borderBottom: '1px solid #E6ECEA', paddingBottom: 16, marginBottom: 30 }}>
          <span data-support-eyebrow style={{ width: 30, height: 4, borderRadius: 2, background: '#06A88C', flex: 'none' }} />
          <h2 data-support-heading style={{ fontWeight: 500, fontSize: 32, margin: 0, color: '#1F3A34' }}>Make a <span style={{ fontWeight: 700 }}>Donation</span></h2>
        </div>

        <div className={styles.donateGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 30, alignItems: 'stretch' }}>
          <div className={styles.donateCard} data-support-card style={{ background: '#F1F8F6', border: '1px solid #E1F3EF', borderRadius: 16, padding: '28px 32px', display: 'flex', flexDirection: 'column', height: '100%', animationDelay: '150ms' }}>
            <h3 style={{ fontWeight: 600, fontSize: 22, margin: '0 0 10px', color: '#12564C' }}>How to give</h3>
            <p style={{ margin: '0 0 22px', fontSize: 17, lineHeight: 1.56, color: '#5A6A66' }}>Contact the hospital office for account details, UPI, or to arrange a donation in kind.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 'auto' }}>
              {giveWays.map((g) => (
                <div key={g.title} style={{ paddingBottom: 12, borderBottom: '1px solid #DCEBE7' }}>
                  <div style={{ fontWeight: 600, fontSize: 18, color: '#12564C', marginBottom: 4 }}>{g.title}</div>
                  <div style={{ fontSize: 17, lineHeight: 1.55, color: '#4E5F5A' }}>{g.detail}</div>
                </div>
              ))}
            </div>
            <a href={HOSPITAL_TEL} className="mgButton" style={{ background: '#06A88C', color: '#FFFFFF', marginTop: 'auto' }}>{HOSPITAL_PHONE}</a>
          </div>
          <div className={styles.donateCard} data-support-card style={{ background: '#FFFFFF', border: '1px solid #DCEBE7', borderRadius: 16, padding: '28px 32px', display: 'flex', flexDirection: 'column', height: '100%', animationDelay: '300ms' }}>
            <h3 style={{ fontWeight: 600, fontSize: 22, margin: '0 0 10px', color: '#1F3A34' }}>Not sure how you can help?</h3>
            <p style={{ margin: '0 0 18px', fontSize: '18.5px', lineHeight: 1.6, color: '#5A6A66' }}>Call the hospital office and ask what is needed this month. It may be a donation, a few hours at a camp, or equipment the wards are waiting on.</p>
            <p style={{ margin: '0 0 0', fontSize: 17, lineHeight: 1.6, color: '#6A7A76' }}>Donations to the hospital are eligible for tax exemption under Section 80G of the Income Tax Act. A receipt and exemption certificate are issued for every contribution.</p>
            <a href={HOSPITAL_TEL} className="mgButton" style={{ background: '#06A88C', color: '#FFFFFF', marginTop: 'auto' }}>{HOSPITAL_PHONE}</a>
          </div>
        </div>
      </SupportUsReveal>

      {/* ===== VOLUNTEER ===== */}
      <SupportUsReveal dataSec="s3" id="volunteer" style={{ background: '#F7FBFA', borderTop: '1px solid #E6EFEC', marginTop: 50, scrollMarginTop: 62 }}>
        <div style={{ maxWidth: 1800, margin: '0 auto', padding: '46px var(--page-pad) 52px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, borderBottom: '1px solid #DCEBE7', paddingBottom: 16, marginBottom: 30 }}>
            <span data-support-eyebrow style={{ width: 30, height: 4, borderRadius: 2, background: '#45B8CC', flex: 'none' }} />
            <h2 data-support-heading style={{ fontWeight: 500, fontSize: 32, margin: 0, color: '#1F3A34' }}>Where Your <span style={{ fontWeight: 700 }}>Support Helps</span></h2>
          </div>
          <p className="mgBodyText" style={{ margin: '0 0 32px', maxWidth: 900 }}>Every contribution goes directly into care. These are the four areas where support makes the biggest difference.</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 26 }}>
            {roles.map((r, i) => (
              <div key={r.title} className={styles.roleCard} data-support-card style={{ background: '#FFFFFF', border: '1px solid #E1EEEA', borderRadius: 12, padding: '26px 28px', transition: 'border-color 0.3s ease, box-shadow 0.3s ease', animationDelay: `${(i + 1) * 150}ms` }}>
                <div style={{ width: 52, height: 52, borderRadius: 12, background: '#E1F3EF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                  <svg data-support-icon width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#0A5F52" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {r.icon.map((d, i) => (
                      <path key={i} d={d} />
                    ))}
                  </svg>
                </div>
                <h3 style={{ fontWeight: 600, fontSize: 21, margin: '0 0 8px', color: '#12564C' }}>{r.title}</h3>
                <p style={{ margin: 0, fontSize: '17.5px', lineHeight: 1.56, color: '#4E5F5A' }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SupportUsReveal>
    </div>
  );
}
