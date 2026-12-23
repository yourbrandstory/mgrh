import { aboutSections } from './about/data';
import { fallbackGroups } from './facilities/data';
import { programmeGroups } from './programmes/data';

export const FONT = `var(--font-dm-sans), 'DM Sans', 'Noto Sans Devanagari', sans-serif`;

export const BAND_BG = '#2AA5AE';
export const BAND_COLOR = '#E4F5F6';
export const BORDER_LINE = '#E6ECEA';
export const INK = '#16413A';
export const NAV_COLOR = '#3A4744';
export const EMERGENCY = '#E1332A';
export const FOOTER_GRADIENT =
  'linear-gradient(122deg, rgb(5, 145, 125) 0%, rgb(9, 144, 153) 55%, rgb(47, 169, 191) 100%)';
export const FOOTER_COLOR = '#DCEDEA';
export const HOSPITAL_PHONE = '+91 02168 260247';
export const HOSPITAL_TEL = 'tel:+912168260247';

export const CONTACT_PERSON_PHONE = '+91 82088 61336';
export const CONTACT_PERSON_TEL = 'tel:+918208861336';

export const WHATSAPP_URL =
  'https://wa.me/918208861336?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20Morarji%20Gokuldas%20Rural%20Hospital.';

export const EMERGENCY_HELPLINE = HOSPITAL_PHONE;
export const EMERGENCY_HELPLINE_HREF = HOSPITAL_TEL;

export const programmeSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const locationIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#CFEDEF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx={12} cy={10} r={2.6} />
  </svg>
);

export const clockIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#CFEDEF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx={12} cy={12} r={9} />
    <path d="M12 7.5V12l3.4 2" />
  </svg>
);

export const phoneIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#CFEDEF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a1 1 0 0 1-1 1A16 16 0 0 1 3 5a1 1 0 0 1 1-1Z" />
  </svg>
);

export const mailIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#CFEDEF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x={3} y={5} width={18} height={14} rx={2} />
    <path d="M3.5 6.5 12 13l8.5-6.5" />
  </svg>
);

export const alertIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
    <circle cx={12} cy={12} r={9.5} />
    <path d="M12 7.5v6M12 16.6v.4" />
  </svg>
);

export const sirenIcon = (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 16v-4a7 7 0 0 1 14 0v4" />
    <path d="M3.5 16h17v3.5h-17z" />
    <path d="M12 2v2M4.2 5.2l1.5 1.5M19.8 5.2l-1.5 1.5" />
  </svg>
);

export const emergencyMenuIcon = (
  <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="#9e2018" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
    <circle cx={12} cy={12} r={9.5} />
    <path d="M12 7.5v6M12 16.6v.4" />
  </svg>
);

export const phoneFilledIcon = (
  <svg width={17} height={17} viewBox="0 0 24 24" fill="#CFEDEF" aria-hidden="true">
    <path d="M6.6 2.2c.5-.1 1 .2 1.1.7l1.1 4.6c.1.4-.1.9-.5 1.1L6.4 9.8a13.5 13.5 0 0 0 7.8 7.8l1.2-1.9c.2-.4.7-.6 1.1-.5l4.6 1.1c.5.1.8.6.7 1.1-.5 2.6-2.8 4.4-5.4 4.3C9.1 21.3 2.7 14.9 2.3 7.6 2.2 5 4 2.7 6.6 2.2Z" />
  </svg>
);

export const alertBandPhoneIcon = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
    <path d="M6.6 2.2c.5-.1 1 .2 1.1.7l1.1 4.6c.1.4-.1.9-.5 1.1L6.4 9.8a13.5 13.5 0 0 0 7.8 7.8l1.2-1.9c.2-.4.7-.6 1.1-.5l4.6 1.1c.5.1.8.6.7 1.1-.5 2.6-2.8 4.4-5.4 4.3C9.1 21.3 2.7 14.9 2.3 7.6 2.2 5 4 2.7 6.6 2.2Z" />
  </svg>
);

export const ADDRESS_LINE = 'Mahabaleshwar - Medha Road, District - Satara – 412 806, Maharashtra';
export const EMAIL_TEXT = 'info@mgrh-mahabaleshwar.org';
export const OPD_TIMINGS = 'OPD Timings: 9 a.m. to 1 p.m. and 4 p.m. to 6 p.m.';

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Doctors', href: '/doctors' },
  { label: 'Programmes', href: '/programmes' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Support Us', href: '/support' },
  { label: 'Contact', href: '/contact' },
];

export const SECTION_LINKS = [
  { label: 'Home · top', href: '/#top' },
  ...aboutSections.map((s) => ({ label: `About · ${s.label}`, href: `/about${s.href}` })),
  ...fallbackGroups.map((g) => ({ label: `Facilities · ${g.title}`, href: `/facilities#${g.id}` })),
  { label: 'Doctors · our team', href: '/doctors#team' },
  { label: 'Programmes · all', href: '/programmes#programmes' },
  ...programmeGroups.map((g) => ({
    label: `Programmes · ${g.title}`,
    href: `/programmes#grp-${programmeSlug(g.title)}`,
  })),
  { label: 'Support · donate', href: '/support#donate' },
  { label: 'Support · volunteer', href: '/support#volunteer' },
];

export const FOOTER_CURVE_COLORS: Record<string, string> = {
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
