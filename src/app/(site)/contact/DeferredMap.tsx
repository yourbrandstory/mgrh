'use client';

import { useEffect, useState } from 'react';
import styles from './contact.module.css';

const MAP_SRC =
  'https://maps.google.com/maps?q=Morarji+Gokuldas+Rural+Hospital,+Mahabaleshwar&t=m&z=15&output=embed';

/**
 * Google Maps is a third-party iframe that can delay the window load event by
 * about a second. Mount it only after the page has loaded so the initial load
 * stays fast; the map then appears in place with no layout shift.
 */
export default function DeferredMap() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(() => setReady(true), 0);
    };

    if (document.readyState === 'complete') {
      schedule();
    } else {
      window.addEventListener('load', schedule, { once: true });
    }

    return () => {
      window.removeEventListener('load', schedule);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className={styles.mapWrap} style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', border: '1px solid #DDEEEA', background: '#EEF3F1', height: 620 }}>
      {ready ? (
        <iframe
          src={MAP_SRC}
          width="100%"
          height="100%"
          style={{ border: 0, display: 'block' }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="Morarji Gokuldas Rural Hospital location"
          className={styles.mapFrame}
        />
      ) : null}
    </div>
  );
}
