// Approved design: mgrh_exact_design/pages/02-about-us.dc.html
// Markup, copy and inline styles converted 1:1 from the design.

export default function AboutPage() {
  return (
    <>
      <div style={{ position: 'fixed', top: '169px', left: '0px', right: '0px', zIndex: '55', background: 'rgba(255, 255, 255, 0.97)', borderBottom: '1px solid rgb(230, 236, 234)', boxShadow: 'rgba(12, 70, 62, 0.5) 0px 12px 30px -22px', transform: 'translateY(-546px)', transition: 'transform 0.28s', pointerEvents: 'none' }}>
        <div style={{ maxWidth: '1800px', margin: '0px auto', padding: '14px 26px', display: 'flex', alignItems: 'center', gap: '18px' }}>
          <span style={{ flex: '0 0 auto', fontWeight: '600', fontSize: '16px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgb(122, 140, 135)' }}>Jump to a section</span>
          <div style={{ flex: '1 1 0%', minWidth: '0px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <a href={'#who'} style={{ flex: '0 0 auto', border: '1px solid rgb(210, 232, 227)', background: 'rgb(255, 255, 255)', color: 'rgb(31, 58, 52)', fontWeight: '500', fontSize: '18px', padding: '7px 14px', borderRadius: '999px', whiteSpace: 'nowrap', transition: 'background 0.25s, border-color 0.25s, color 0.25s' }}>
              <span>Who we are</span>
            </a>
            <a href={'#vision'} style={{ flex: '0 0 auto', border: '1px solid rgb(210, 232, 227)', background: 'rgb(255, 255, 255)', color: 'rgb(31, 58, 52)', fontWeight: '500', fontSize: '18px', padding: '7px 14px', borderRadius: '999px', whiteSpace: 'nowrap', transition: 'background 0.25s, border-color 0.25s, color 0.25s' }}>
              <span>Vision & Mission</span>
            </a>
            <a href={'#why'} style={{ flex: '0 0 auto', border: '1px solid rgb(210, 232, 227)', background: 'rgb(255, 255, 255)', color: 'rgb(31, 58, 52)', fontWeight: '500', fontSize: '18px', padding: '7px 14px', borderRadius: '999px', whiteSpace: 'nowrap', transition: 'background 0.25s, border-color 0.25s, color 0.25s' }}>
              <span>Why choose us</span>
            </a>
            <a href={'#location'} style={{ flex: '0 0 auto', border: '1px solid rgb(210, 232, 227)', background: 'rgb(255, 255, 255)', color: 'rgb(31, 58, 52)', fontWeight: '500', fontSize: '18px', padding: '7px 14px', borderRadius: '999px', whiteSpace: 'nowrap', transition: 'background 0.25s, border-color 0.25s, color 0.25s' }}>
              <span>Where we are</span>
            </a>
            <a href={'#history'} style={{ flex: '0 0 auto', border: '1px solid rgb(210, 232, 227)', background: 'rgb(255, 255, 255)', color: 'rgb(31, 58, 52)', fontWeight: '500', fontSize: '18px', padding: '7px 14px', borderRadius: '999px', whiteSpace: 'nowrap', transition: 'background 0.25s, border-color 0.25s, color 0.25s' }}>
              <span>Our History</span>
            </a>
          </div>
        </div>
      </div>
      <section style={{ position: 'relative', overflow: 'hidden', borderBottomLeftRadius: '0px', borderBottomRightRadius: '0px' }}>
        <div style={{ position: 'absolute', inset: '0px', zIndex: '0', background: 'rgb(39, 160, 142)' }}>
        </div>
        <div style={{ position: 'absolute', inset: '0px 0px 0px 46%', zIndex: '1', overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent 0%, rgb(0, 0, 0) 30%)' }}>
          <img src={'/images/about-hero-aerial.webp'} alt={''} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', display: 'block', animation: '28s ease-in-out 0s infinite normal none running mgPan', willChange: 'transform' }} />
        </div>
        <div style={{ position: 'absolute', inset: '0px', zIndex: '2', background: 'linear-gradient(90deg, rgba(38, 160, 142, 0.82) 0%, rgba(42, 166, 149, 0.74) 34%, rgba(46, 172, 156, 0.6) 50%, rgba(50, 178, 162, 0.42) 62%, rgba(36, 164, 150, 0.18) 72%, rgba(36, 164, 150, 0) 82%, rgba(36, 164, 150, 0) 100%)' }}>
        </div>
        <div style={{ position: 'relative', zIndex: '4', maxWidth: '1800px', margin: '0px auto', padding: '52px 26px 84px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', fontSize: '17px', letterSpacing: '0.12em', fontWeight: '500', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.72)', marginBottom: '40px', flexWrap: 'wrap' }}>
            <span style={{ cursor: 'pointer' }}>Home</span>
            <span style={{ opacity: '0.5' }}>/</span>
            <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>About Us</span>
          </div>
          <div style={{ maxWidth: '640px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'rgba(255, 255, 255, 0.16)', border: '1px solid rgba(255, 255, 255, 0.28)', color: 'rgb(234, 247, 244)', fontSize: '17px', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '7px 15px', borderRadius: '999px', marginBottom: '22px' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'rgb(199, 237, 230)' }}>
              </span> Serving Mahabaleshwar since 1914 </div>
            <h1 style={{ fontWeight: '500', fontSize: '66px', lineHeight: '1.02', margin: '0px 0px 20px', color: 'rgb(255, 255, 255)', letterSpacing: '-0.025em' }}>About <span style={{ fontWeight: '700' }}>Us</span>
            </h1>
            <p style={{ fontSize: '24px', lineHeight: '1.6', color: 'rgba(255, 255, 255, 0.92)', margin: '0px', maxWidth: '560px' }}>Situated in the lush green landscape of Mahabaleshwar, District Satara, Maharashtra, India</p>
          </div>
        </div>
      </section>
      <section id={'who'} style={{ maxWidth: '1800px', margin: '0px auto', padding: '48px 26px 10px', scrollMarginTop: '130px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', borderBottom: '1px solid rgb(230, 236, 234)', paddingBottom: '14px', marginBottom: '34px' }}>
          <span style={{ width: '30px', height: '4px', borderRadius: '2px', background: 'rgb(6, 168, 140)' }}>
          </span>
          <h2 style={{ fontWeight: '600', fontSize: '33px', margin: '0px', color: 'rgb(31, 58, 52)' }}>Who we are</h2>
        </div>
        <p style={{ fontWeight: '500', fontSize: '32px', lineHeight: '1.2', letterSpacing: '-0.015em', color: 'rgb(18, 86, 76)', margin: '0px 0px 30px' }}>Serving Mahabaleshwar <span style={{ fontWeight: '700' }}>since 1914</span>
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '56px', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '900px' }}>
            <p style={{ margin: '0px', fontSize: '24px', lineHeight: '1.6', color: 'rgb(78, 95, 90)' }}>Morarji Gokuldas Rural Hospital is situated amidst the lush green landscape of Mahabaleshwar in Satara District, Maharashtra. The hospital building was generously donated by Shri Morarji Gokuldas in 1914 and has been serving the people of Mahabaleshwar and the surrounding villages ever since. Over the years, the hospital has been administered by the Central Government, Zilla Parishad, Municipal Council, and, since 1988, the Government of Maharashtra.</p>
            <p style={{ margin: '0px', fontSize: '24px', lineHeight: '1.6', color: 'rgb(78, 95, 90)' }}>Following a PPP-mode agreement signed in February 2019 between the Health Ministry of the Government of Maharashtra and the Indian Red Cross Society’s Bel-Air Hospital, Panchgani. The Rural Hospital has been renovated and re-equipped by IRCS, Bel-Air Hospital, Panchgani.</p>
            <p style={{ margin: '0px', fontSize: '24px', lineHeight: '1.6', color: 'rgb(78, 95, 90)' }}>Consultations, diagnostic tests, medicines, and inpatient care are provided free of charge under one roof to the local and rural population, as well as to visitors to the region. The hospital is managed by a team of qualified professionals, and the Mahabaleshwar Rural Hospital Managing Committee is headed by Mr. Jayasinh Mariwala, Chairman.</p>
          </div>
          <div>
            <div style={{ maxWidth: '695px', overflow: 'hidden', background: 'rgb(238, 243, 241)', borderTop: '4px solid rgb(225, 51, 42)' }}>
              <img src={'/images/about-hospital-front.webp'} alt={'The renovated hospital building, Mahabaleshwar'} style={{ width: '100%', maxWidth: '695px', display: 'block' }} />
            </div>
            <div style={{ margin: '11px 2px 0px', fontSize: '18px', color: 'rgb(90, 106, 102)' }}>Renovated Hospital Building in 2019</div>
          </div>
        </div>
      </section>
      <section id={'vision'} style={{ maxWidth: '1800px', margin: '0px auto', padding: '48px 26px 10px', scrollMarginTop: '130px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', borderBottom: '1px solid rgb(230, 236, 234)', paddingBottom: '14px', marginBottom: '32px' }}>
          <span style={{ width: '30px', height: '4px', borderRadius: '2px', background: 'rgb(6, 168, 140)' }}>
          </span>
          <h2 style={{ fontWeight: '600', fontSize: '33px', margin: '0px', color: 'rgb(31, 58, 52)' }}>Vision & Mission</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px', alignItems: 'stretch' }}>
          <div data-tl={'vision'} style={{ position: 'relative', overflow: 'hidden', background: 'rgb(232, 246, 243)', borderRadius: '20px 20px 130px', padding: '36px 38px 40px', opacity: '0', transform: 'translateX(-26px)', transition: 'opacity 0.7s, transform 0.75s cubic-bezier(0.22, 0.85, 0.28, 1), box-shadow 0.35s' }}>
            <div style={{ position: 'absolute', right: '-40px', bottom: '-60px', width: '220px', height: '220px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(6, 168, 140, 0.14) 0%, rgba(6, 168, 140, 0) 70%)' }}>
            </div>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
              <span style={{ height: '6px', borderRadius: '3px', background: 'rgb(6, 168, 140)', width: '0px', transition: 'width 0.8s cubic-bezier(0.22, 0.85, 0.28, 1) 0.15s' }}>
              </span>
              <h3 style={{ fontWeight: '500', fontSize: '32px', margin: '0px', color: 'rgb(31, 58, 52)', whiteSpace: 'nowrap' }}>Our <span style={{ fontWeight: '700' }}>VISION</span>
              </h3>
            </div>
            <p style={{ position: 'relative', margin: '0px', fontSize: '24px', lineHeight: '1.62', color: 'rgb(35, 66, 59)', maxWidth: '430px' }}>To be the preferred Primary Care Hospital in the region providing state-of-the-art medical facilities with care and compassion</p>
          </div>
          <div data-tl={'mission'} style={{ position: 'relative', overflow: 'hidden', background: 'rgb(228, 244, 246)', borderRadius: '20px 20px 130px', padding: '36px 38px 40px', opacity: '0', transform: 'translateX(26px)', transition: 'opacity 0.7s 0.12s, transform 0.75s cubic-bezier(0.22, 0.85, 0.28, 1) 0.12s, box-shadow 0.35s' }}>
            <div style={{ position: 'absolute', right: '-40px', bottom: '-60px', width: '220px', height: '220px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(69, 184, 204, 0.16) 0%, rgba(69, 184, 204, 0) 70%)' }}>
            </div>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
              <span style={{ height: '6px', borderRadius: '3px', background: 'rgb(69, 184, 204)', width: '0px', transition: 'width 0.8s cubic-bezier(0.22, 0.85, 0.28, 1) 0.27s' }}>
              </span>
              <h3 style={{ fontWeight: '500', fontSize: '32px', margin: '0px', color: 'rgb(31, 58, 52)', whiteSpace: 'nowrap' }}>Our <span style={{ fontWeight: '700' }}>MISSION</span>
              </h3>
            </div>
            <p style={{ position: 'relative', margin: '0px', fontSize: '24px', lineHeight: '1.62', color: 'rgb(35, 66, 59)', maxWidth: '450px' }}>To deliver Quality Healthcare to both the local & rural population and tourists in the region, offering comprehensive services including consultations, diagnostic tests, medication and hospital stay all provided free of charge under one roof</p>
          </div>
        </div>
      </section>
      <section id={'why'} style={{ maxWidth: '1800px', margin: '0px auto', padding: '56px 26px 10px', scrollMarginTop: '130px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', borderBottom: '1px solid rgb(230, 236, 234)', paddingBottom: '14px', marginBottom: '14px' }}>
          <span style={{ width: '30px', height: '4px', borderRadius: '2px', background: 'rgb(6, 168, 140)' }}>
          </span>
          <h2 style={{ fontWeight: '600', fontSize: '33px', margin: '0px', color: 'rgb(31, 58, 52)' }}>Why Choose Us?</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginTop: '32px' }}>
          <div style={{ position: 'relative', overflow: 'hidden', background: 'rgb(255, 255, 255)', border: '1px solid rgb(220, 235, 231)', borderRadius: '20px 20px 90px', padding: '34px 32px 40px', transition: 'transform 0.35s, box-shadow 0.35s, border-color 0.35s' }}>
            <div style={{ position: 'absolute', right: '22px', top: '12px', fontWeight: '700', fontSize: '84px', lineHeight: '1', color: 'rgb(232, 246, 243)', letterSpacing: '-0.04em' }}>01</div>
            <div style={{ position: 'relative', width: '60px', height: '60px', borderRadius: '16px', background: 'rgb(225, 243, 239)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '22px' }}>
              <svg width={'30'} height={'30'} viewBox={'0 0 24 24'} fill={'none'} stroke={'#0A7A6A'} strokeWidth={'1.9'} strokeLinecap={'round'} strokeLinejoin={'round'}>
                <path d={'M3 18V8'} />
                <path d={'M3 13h18v5'} />
                <path d={'M21 18v-3'} />
                <path d={'M7 13v-2.5a1.5 1.5 0 0 1 1.5-1.5H11a2 2 0 0 1 2 2v2'} />
              </svg>
            </div>
            <h3 style={{ position: 'relative', fontWeight: '700', fontSize: '26px', lineHeight: '1.22', margin: '0px 0px 12px', color: 'rgb(11, 79, 69)' }}>30-Bed Hospital</h3>
            <p style={{ position: 'relative', margin: '0px', fontSize: '21px', lineHeight: '1.55', color: 'rgb(78, 95, 90)' }}>Comprehensive inpatient and outpatient care.</p>
          </div>
          <div style={{ position: 'relative', overflow: 'hidden', background: 'rgb(255, 255, 255)', border: '1px solid rgb(220, 235, 231)', borderRadius: '20px 20px 90px', padding: '34px 32px 40px', transition: 'transform 0.35s, box-shadow 0.35s, border-color 0.35s' }}>
            <div style={{ position: 'absolute', right: '22px', top: '12px', fontWeight: '700', fontSize: '84px', lineHeight: '1', color: 'rgb(232, 246, 243)', letterSpacing: '-0.04em' }}>02</div>
            <div style={{ position: 'relative', width: '60px', height: '60px', borderRadius: '16px', background: 'rgb(225, 243, 239)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '22px' }}>
              <svg width={'30'} height={'30'} viewBox={'0 0 24 24'} fill={'none'} stroke={'#0A7A6A'} strokeWidth={'1.9'} strokeLinecap={'round'} strokeLinejoin={'round'}>
                <circle cx={'12'} cy={'12'} r={'9'} />
                <path d={'M12 7v5l3 2'} />
              </svg>
            </div>
            <h3 style={{ position: 'relative', fontWeight: '700', fontSize: '26px', lineHeight: '1.22', margin: '0px 0px 12px', color: 'rgb(11, 79, 69)' }}>24×7 Emergency Care</h3>
            <p style={{ position: 'relative', margin: '0px', fontSize: '21px', lineHeight: '1.55', color: 'rgb(78, 95, 90)' }}>Emergency and casualty services available round the clock.</p>
          </div>
          <div style={{ position: 'relative', overflow: 'hidden', background: 'rgb(255, 255, 255)', border: '1px solid rgb(220, 235, 231)', borderRadius: '20px 20px 90px', padding: '34px 32px 40px', transition: 'transform 0.35s, box-shadow 0.35s, border-color 0.35s' }}>
            <div style={{ position: 'absolute', right: '22px', top: '12px', fontWeight: '700', fontSize: '84px', lineHeight: '1', color: 'rgb(232, 246, 243)', letterSpacing: '-0.04em' }}>03</div>
            <div style={{ position: 'relative', width: '60px', height: '60px', borderRadius: '16px', background: 'rgb(225, 243, 239)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '22px' }}>
              <svg width={'30'} height={'30'} viewBox={'0 0 24 24'} fill={'none'} stroke={'#0A7A6A'} strokeWidth={'1.9'} strokeLinecap={'round'} strokeLinejoin={'round'}>
                <path d={'M6 3v6a4 4 0 0 0 8 0V3'} />
                <path d={'M10 13v3a4 4 0 0 0 8 0v-2'} />
                <circle cx={'18'} cy={'12'} r={'2'} />
              </svg>
            </div>
            <h3 style={{ position: 'relative', fontWeight: '700', fontSize: '26px', lineHeight: '1.22', margin: '0px 0px 12px', color: 'rgb(11, 79, 69)' }}>Specialist Services</h3>
            <p style={{ position: 'relative', margin: '0px', fontSize: '21px', lineHeight: '1.55', color: 'rgb(78, 95, 90)' }}>Physician, Gynaecology, Paediatrics, Orthopaedics, General Surgery, Anaesthesia and Ophthalmic services.</p>
          </div>
          <div style={{ position: 'relative', overflow: 'hidden', background: 'rgb(255, 255, 255)', border: '1px solid rgb(220, 235, 231)', borderRadius: '20px 20px 90px', padding: '34px 32px 40px', transition: 'transform 0.35s, box-shadow 0.35s, border-color 0.35s' }}>
            <div style={{ position: 'absolute', right: '22px', top: '12px', fontWeight: '700', fontSize: '84px', lineHeight: '1', color: 'rgb(232, 246, 243)', letterSpacing: '-0.04em' }}>04</div>
            <div style={{ position: 'relative', width: '60px', height: '60px', borderRadius: '16px', background: 'rgb(225, 243, 239)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '22px' }}>
              <svg width={'30'} height={'30'} viewBox={'0 0 24 24'} fill={'none'} stroke={'#0A7A6A'} strokeWidth={'1.9'} strokeLinecap={'round'} strokeLinejoin={'round'}>
                <path d={'M3 20h18'} />
                <path d={'M5 20V10l5-4 5 4v10'} />
                <path d={'M15 20v-6h4v6'} />
                <path d={'M9 20v-4h2v4'} />
              </svg>
            </div>
            <h3 style={{ position: 'relative', fontWeight: '700', fontSize: '26px', lineHeight: '1.22', margin: '0px 0px 12px', color: 'rgb(11, 79, 69)' }}>Rural & Community Focus</h3>
            <p style={{ position: 'relative', margin: '0px', fontSize: '21px', lineHeight: '1.55', color: 'rgb(78, 95, 90)' }}>Healthcare for local communities, surrounding villages and visitors.</p>
          </div>
        </div>
      </section>
      <section id={'location'} style={{ maxWidth: '1800px', margin: '0px auto', padding: '50px 26px 10px', scrollMarginTop: '130px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', borderBottom: '1px solid rgb(230, 236, 234)', paddingBottom: '14px', marginBottom: '28px' }}>
          <span style={{ width: '30px', height: '4px', borderRadius: '2px', background: 'rgb(6, 168, 140)' }}>
          </span>
          <h2 style={{ fontWeight: '600', fontSize: '33px', margin: '0px', color: 'rgb(31, 58, 52)' }}>Where we are</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))', gap: '44px', alignItems: 'start' }}>
          <div>
            <div style={{ borderTop: '4px solid rgb(225, 51, 42)', overflow: 'hidden', background: 'rgb(238, 243, 241)', aspectRatio: '16 / 10' }}>
              <img src={'/images/about-hospital-zoom.webp'} alt={'Close aerial view of the hospital building'} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 55%', display: 'block', animation: '28s ease-in-out 0s infinite normal none running mgPan' }} />
            </div>
            <div style={{ margin: '11px 2px 0px', fontSize: '17px', color: 'rgb(90, 106, 102)' }}>The hospital building, seen from above</div>
          </div>
          <div>
            <h3 style={{ fontWeight: '600', fontSize: '28px', margin: '0px 0px 14px', color: 'rgb(31, 58, 52)', lineHeight: '1.26' }}>Aerial view of MORARJI GOKULDAS RURAL HOSPITAL, in Mahabaleshwar</h3>
            <p style={{ margin: '0px 0px 24px', fontSize: '22px', lineHeight: '1.62', color: 'rgb(78, 95, 90)' }}>Situated in the lush green landscape of Mahabaleshwar, District Satara, Maharashtra, India</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: 'rgb(241, 248, 246)', borderRadius: '16px', padding: '24px 26px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '14px', alignItems: 'baseline' }}>
                <span style={{ fontSize: '15px', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgb(122, 140, 135)' }}>
                  <span>Address</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', fontSize: '20px', lineHeight: '1.5', color: 'rgb(35, 66, 59)' }}>
                  <span>
                    <span>Mahabaleshwar - Medha Road, District - Satara – 412 806, Maharashtra, India</span>
                  </span>
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '14px', alignItems: 'baseline' }}>
                <span style={{ fontSize: '15px', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgb(122, 140, 135)' }}>
                  <span>Nearest city</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', fontSize: '20px', lineHeight: '1.5', color: 'rgb(35, 66, 59)' }}>
                  <span>
                    <span>Pune, about 120 km north-east</span>
                  </span>
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '14px', alignItems: 'baseline' }}>
                <span style={{ fontSize: '15px', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgb(122, 140, 135)' }}>
                  <span>Serving</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', fontSize: '20px', lineHeight: '1.5', color: 'rgb(35, 66, 59)' }}>
                  <span>
                    <span>Mahabaleshwar town, surrounding villages and visitors to the region</span>
                  </span>
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '14px', alignItems: 'baseline' }}>
                <span style={{ fontSize: '15px', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgb(122, 140, 135)' }}>
                  <span>contact</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', fontSize: '20px', lineHeight: '1.5', color: 'rgb(35, 66, 59)' }}>
                  <svg width={'18'} height={'18'} viewBox={'0 0 24 24'} fill={'#0A8E7B'} style={{ flex: '0 0 auto' }}>
                    <path d={'M6.6 2.2c.5-.1 1 .2 1.1.7l1.1 4.6c.1.4-.1.9-.5 1.1L6.4 9.8a13.5 13.5 0 0 0 7.8 7.8l1.2-1.9c.2-.4.7-.6 1.1-.5l4.6 1.1c.5.1.8.6.7 1.1-.5 2.6-2.8 4.4-5.4 4.3C9.1 21.3 2.7 14.9 2.3 7.6 2.2 5 4 2.7 6.6 2.2Z'} />
                  </svg>
                  <span>
                    <span>+91 02168 260247</span>
                  </span>
                </span>
              </div>
            </div>
          </div>
          <div>
            <img src={'/images/about-map-full.webp'} alt={'Map of Maharashtra showing Mumbai, Pune, Mahabaleshwar and Satara'} style={{ width: '100%', maxWidth: '360px', display: 'block' }} />
            <div style={{ margin: '11px 2px 0px', fontSize: '17px', color: 'rgb(90, 106, 102)' }}>Mahabaleshwar sits in Satara District, south of Pune</div>
          </div>
        </div>
      </section>
      <section id={'history'} style={{ position: 'relative', marginTop: '54px', padding: '52px 0px 20px', background: 'linear-gradient(rgb(244, 250, 248) 0%, rgb(255, 255, 255) 100%)', scrollMarginTop: '130px' }}>
        <div style={{ maxWidth: '1800px', margin: '0px auto', padding: '0px 26px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '24px', borderBottom: '1px solid rgb(230, 236, 234)', paddingBottom: '14px', marginBottom: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px' }}>
              <span style={{ width: '30px', height: '4px', borderRadius: '2px', background: 'rgb(6, 168, 140)' }}>
              </span>
              <h2 style={{ fontWeight: '600', fontSize: '33px', margin: '0px', color: 'rgb(31, 58, 52)' }}>Our History</h2>
            </div>
          </div>
          <p style={{ margin: '26px 0px 0px', fontSize: '21px', lineHeight: '1.6', color: 'rgb(106, 122, 118)', maxWidth: '720px' }}>A hundred years of care, in eleven decades of custody.</p>
        </div>
        <div style={{ position: 'relative', height: '2268px' }}>
          <div style={{ position: 'sticky', top: '286px', height: 'calc(-286px + 100vh)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ maxWidth: '1800px', width: '100%', margin: '0px auto', padding: '14px 26px 0px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '18px', flexWrap: 'wrap' }}>
              <div style={{ fontSize: '17px', color: 'rgb(90, 106, 102)' }}>Scroll down to explore our timeline</div>
              <div style={{ flex: '0 1 700px', minWidth: '240px', height: '8px', borderRadius: '999px', background: 'rgb(225, 238, 234)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '3%', borderRadius: '999px', background: 'linear-gradient(90deg, rgb(6, 168, 140), rgb(69, 184, 204))' }}>
                </div>
              </div>
              <div style={{ fontSize: '17px', color: 'rgb(90, 106, 102)', minWidth: '110px', textAlign: 'left' }}>
                <span>0%</span> explored</div>
            </div>
            <div style={{ position: 'relative', flex: '1 1 0%', minHeight: '0px', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: '0px', right: '0px', top: '50%', height: '4px', marginTop: '-2px', background: 'linear-gradient(90deg, rgb(191, 227, 219), rgb(10, 142, 123) 40%, rgb(69, 184, 204))' }}>
              </div>
              <div style={{ position: 'absolute', left: '0px', top: '0px', bottom: '0px', display: 'flex', alignItems: 'center', gap: '36px', padding: '0px 8vw', transform: 'translate3d(0px, 0px, 0px)', willChange: 'transform' }}>
                <div style={{ flex: '0 0 auto', width: '360px', maxHeight: '198px', overflow: 'hidden', margin: '0px', background: 'rgb(255, 255, 255)', border: '1px solid rgb(230, 236, 234)', borderRadius: '18px', padding: '20px 22px 22px', boxShadow: 'rgba(6, 80, 68, 0.5) 0px 28px 56px -40px', transform: 'translateY(-8px) scale(1.02)', transition: 'transform 0.5s cubic-bezier(0.22, 0.85, 0.28, 1), box-shadow 0.5s' }}>
                  <div role={'img'} aria-label={'Foundation stone, laid 22nd May 1914'} style={{ borderRadius: '14px', backgroundColor: 'rgb(238, 243, 241)', height: '0px', backgroundImage: 'url("assets/about-foundation-stone.png")', backgroundSize: 'cover', backgroundPosition: 'center center', marginBottom: '14px' }}>
                  </div>
                  <span style={{ display: 'inline-block', background: 'rgb(10, 142, 123)', color: 'rgb(255, 255, 255)', fontWeight: '700', fontSize: '16px', padding: '5px 13px', borderRadius: '999px', marginBottom: '10px' }}>
                    <span>1914</span>
                  </span>
                  <p style={{ margin: '0px', fontSize: '18px', lineHeight: '1.5', color: 'rgb(60, 83, 77)' }}>
                    <span>Shri Moraji Gokuldas donated the Hospital Building to the Central Government in 1914.</span>
                  </p>
                </div>
                <div style={{ flex: '0 0 auto', width: '360px', maxHeight: '198px', overflow: 'hidden', margin: '0px', background: 'rgb(255, 255, 255)', border: '1px solid rgb(230, 236, 234)', borderRadius: '18px', padding: '20px 22px 22px', boxShadow: 'rgba(6, 80, 68, 0.5) 0px 28px 56px -40px', transform: 'none', transition: 'transform 0.5s cubic-bezier(0.22, 0.85, 0.28, 1), box-shadow 0.5s' }}>
                  <div role={'img'} aria-label={'The original hospital building, donated in 1914'} style={{ borderRadius: '14px', backgroundColor: 'rgb(238, 243, 241)', height: '0px', backgroundImage: 'url("assets/about-building.png")', backgroundSize: 'cover', backgroundPosition: 'center center', marginBottom: '14px' }}>
                  </div>
                  <span style={{ display: 'inline-block', background: 'rgb(43, 163, 184)', color: 'rgb(255, 255, 255)', fontWeight: '700', fontSize: '16px', padding: '5px 13px', borderRadius: '999px', marginBottom: '10px' }}>
                    <span>1914-62</span>
                  </span>
                  <p style={{ margin: '0px', fontSize: '18px', lineHeight: '1.5', color: 'rgb(60, 83, 77)' }}>
                    <span>The Hospital was run by the Central Government under the name of “Moraji Gokuldas General Hospital” till 1962.</span>
                  </p>
                </div>
                <div style={{ flex: '0 0 auto', width: '360px', maxHeight: '198px', overflow: 'hidden', margin: '0px', background: 'rgb(255, 255, 255)', border: '1px solid rgb(230, 236, 234)', borderRadius: '18px', padding: '20px 22px 22px', boxShadow: 'rgba(6, 80, 68, 0.5) 0px 28px 56px -40px', transform: 'none', transition: 'transform 0.5s cubic-bezier(0.22, 0.85, 0.28, 1), box-shadow 0.5s' }}>
                  <span style={{ display: 'inline-block', background: 'rgb(225, 51, 42)', color: 'rgb(255, 255, 255)', fontWeight: '700', fontSize: '16px', padding: '5px 13px', borderRadius: '999px', marginBottom: '10px' }}>
                    <span>1962-74</span>
                  </span>
                  <p style={{ margin: '0px', fontSize: '18px', lineHeight: '1.5', color: 'rgb(60, 83, 77)' }}>
                    <span>The Hospital was handed over to the Zilla Parisahad, Satara in 1962. It was working as a Primary Health Care Centre till 1974.</span>
                  </p>
                </div>
                <div style={{ flex: '0 0 auto', width: '360px', maxHeight: '198px', overflow: 'hidden', margin: '0px', background: 'rgb(255, 255, 255)', border: '1px solid rgb(230, 236, 234)', borderRadius: '18px', padding: '20px 22px 22px', boxShadow: 'rgba(6, 80, 68, 0.5) 0px 28px 56px -40px', transform: 'none', transition: 'transform 0.5s cubic-bezier(0.22, 0.85, 0.28, 1), box-shadow 0.5s' }}>
                  <span style={{ display: 'inline-block', background: 'rgb(11, 101, 88)', color: 'rgb(255, 255, 255)', fontWeight: '700', fontSize: '16px', padding: '5px 13px', borderRadius: '999px', marginBottom: '10px' }}>
                    <span>1974-88</span>
                  </span>
                  <p style={{ margin: '0px', fontSize: '18px', lineHeight: '1.5', color: 'rgb(60, 83, 77)' }}>
                    <span>The Hospital was handed over to the Municipal Corporation of Mahabaleshwar in 1974. The Hospital was run by the Municipal Corporation till 1988.</span>
                  </p>
                </div>
                <div style={{ flex: '0 0 auto', width: '360px', maxHeight: '198px', overflow: 'hidden', margin: '0px', background: 'rgb(255, 255, 255)', border: '1px solid rgb(230, 236, 234)', borderRadius: '18px', padding: '20px 22px 22px', boxShadow: 'rgba(6, 80, 68, 0.5) 0px 28px 56px -40px', transform: 'none', transition: 'transform 0.5s cubic-bezier(0.22, 0.85, 0.28, 1), box-shadow 0.5s' }}>
                  <span style={{ display: 'inline-block', background: 'rgb(10, 142, 123)', color: 'rgb(255, 255, 255)', fontWeight: '700', fontSize: '16px', padding: '5px 13px', borderRadius: '999px', marginBottom: '10px' }}>
                    <span>1988-2019</span>
                  </span>
                  <p style={{ margin: '0px', fontSize: '18px', lineHeight: '1.5', color: 'rgb(60, 83, 77)' }}>
                    <span>It was handed over to Government of Maharashtra on 1st February 1988. Since then, the Hospital is working under the name of ‘Morarji Gokuldas Rural Hospital’ Mahabaleshwar.</span>
                  </p>
                </div>
                <div style={{ flex: '0 0 auto', width: '360px', maxHeight: '198px', overflow: 'hidden', margin: '0px', background: 'rgb(255, 255, 255)', border: '1px solid rgb(230, 236, 234)', borderRadius: '18px', padding: '20px 22px 22px', boxShadow: 'rgba(6, 80, 68, 0.5) 0px 28px 56px -40px', transform: 'none', transition: 'transform 0.5s cubic-bezier(0.22, 0.85, 0.28, 1), box-shadow 0.5s' }}>
                  <div role={'img'} aria-label={'The hospital today, after renovation'} style={{ borderRadius: '14px', backgroundColor: 'rgb(238, 243, 241)', height: '0px', backgroundImage: 'url("assets/about-building-new.png")', backgroundSize: 'cover', backgroundPosition: 'center center', marginBottom: '14px' }}>
                  </div>
                  <span style={{ display: 'inline-block', background: 'rgb(43, 163, 184)', color: 'rgb(255, 255, 255)', fontWeight: '700', fontSize: '16px', padding: '5px 13px', borderRadius: '999px', marginBottom: '10px' }}>
                    <span>2019 - present</span>
                  </span>
                  <p style={{ margin: '0px', fontSize: '18px', lineHeight: '1.5', color: 'rgb(60, 83, 77)' }}>
                    <span>In February 2019, a tripartite agreement was signed by Health Ministry, Government of Maharashtra, the Red Cross Society and Bel-Air.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ maxWidth: '1800px', margin: '0px auto', padding: '0px 26px' }}>
          <div data-tl={'closing'} style={{ height: '0px' }}>
          </div>
        </div>
      </section>
      <section style={{ maxWidth: '1800px', margin: '0px auto', padding: '34px 26px 70px' }}>
        <div style={{ background: 'rgb(241, 248, 246)', border: '1px solid rgb(225, 243, 239)', borderRadius: '20px', padding: '38px 42px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '28px', flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '640px' }}>
            <h3 style={{ fontWeight: '600', fontSize: '27px', margin: '0px 0px 8px', color: 'rgb(31, 58, 52)' }}>Planning a visit?</h3>
            <p style={{ margin: '0px', fontSize: '20.5px', lineHeight: '1.6', color: 'rgb(90, 106, 102)' }}>Consultations, diagnostic tests, medication and hospital stay are provided free of charge under one roof for the local and rural population and for visitors to the region.</p>
          </div>
          <a href={'tel:+9102168260247'} style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'rgb(6, 168, 140)', color: 'rgb(255, 255, 255)', fontWeight: '700', fontSize: '20px', padding: '14px 26px', borderRadius: '999px', whiteSpace: 'nowrap' }}>Call the hospital</a>
        </div>
      </section>
      <div style={{ position: 'fixed', right: '30px', bottom: '30px', zIndex: '90', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '14px' }}>
        <button type={'button'} aria-expanded={'false'} aria-label={'Browse this page'} style={{ width: '64px', height: '64px', borderRadius: '50%', borderWidth: 'medium', borderStyle: 'none', borderColor: 'currentcolor', borderImage: 'none', cursor: 'pointer', background: 'rgb(225, 51, 42)', color: 'rgb(255, 255, 255)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'rgba(225, 51, 42, 0.6) 0px 16px 34px -10px' }}>
          <svg width={'28'} height={'28'} viewBox={'0 0 24 24'} fill={'none'} stroke={'#ffffff'} strokeWidth={'1.8'} strokeLinecap={'round'} strokeLinejoin={'round'}>
            <path d={'M4 21V9.4a1 1 0 0 1 .55-.9L11.5 5a1 1 0 0 1 .9 0l7.05 3.5a1 1 0 0 1 .55.9V21'} />
            <path d={'M2.5 21h19'} />
            <path d={'M12 9.6v5.2M9.4 12.2h5.2'} strokeWidth={'2.1'} />
            <path d={'M9.6 21v-3.1h4.8V21'} />
          </svg>
        </button>
      </div>

    </>
  );
}
