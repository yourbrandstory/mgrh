'use client';

import { useState } from 'react';
import styles from './about.module.css';

export default function AboutReadMore() {
  const [whoExpanded, setWhoExpanded] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 900, height: '100%' }}>
      <p className="mgBodyText" style={{ margin: 0 }}>
        Morarji Gokuldas Rural Hospital is situated amidst the lush green landscape of Mahabaleshwar in Satara District, Maharashtra. The hospital building was generously donated by Shri Morarji Gokuldas in 1914 and has been serving the people of Mahabaleshwar and the surrounding villages ever since.
      </p>
      <p className="mgBodyText" style={{ margin: 0 }}>
        Over the years, the hospital has been administered by the Central Government, Zilla Parishad, Municipal Council, and, since 1988, the Government of Maharashtra.
      </p>
      <p className="mgBodyText" style={{ margin: 0 }}>
        Following a PPP-mode agreement signed in February 2019 between the Health Ministry of the Government of Maharashtra and the Indian Red Cross Society's Bel-Air Hospital, Panchgani, the Rural Hospital has undergone significant renovation and modernisation.
      </p>
      {whoExpanded ? (
        <>
          <p className="mgBodyText" style={{ margin: 0 }}>
            The hospital is managed by a team of qualified professionals under the leadership of Mr. Jayasingh Mariwala, Chairman of the Rural Hospital Managing Committee. Under his guidance, the hospital has been renovated and re-equipped to enhance the quality of healthcare services. It provides consultations, diagnostic tests, medicines and inpatient care, all free of charge under one roof, catering to the healthcare needs of the local and rural population as well as visitors to the region.
          </p>
        </>
      ) : null}
      <button
        type="button"
        onClick={() => setWhoExpanded((v) => !v)}
        className={`mgButton ${styles.readMoreBtn}`}
        style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
        aria-expanded={whoExpanded ? 'true' : 'false'}
      >
        {whoExpanded ? 'Read Less' : 'Read More'}
        <svg
          width={17}
          height={17}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transform: whoExpanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}
