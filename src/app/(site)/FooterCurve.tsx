'use client';

import { usePathname } from 'next/navigation';
import styles from './layout.module.css';
import { FOOTER_CURVE_COLORS } from './siteChromeShared';

export default function FooterCurve() {
  const pathname = usePathname();
  const footerCurveColor = FOOTER_CURVE_COLORS[pathname] || '#FFFFFF';

  return (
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
  );
}
