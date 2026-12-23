import styles from './facilities.module.css';

export default function FacilitiesGroupHeading({
  title,
  blurb,
  bandBg,
}: {
  title: string;
  blurb?: string;
  bandBg: string;
}) {
  return (
    <div
      className={styles.groupBand}
      style={{
        background: bandBg,
        borderLeft: '6px solid #06A88C',
        borderRadius: 14,
        padding: '24px 30px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 26,
        marginBottom: 34,
        flexWrap: 'wrap',
      }}
    >
      <h2 style={{ fontWeight: 600, fontSize: 27, margin: 0, color: '#12564C' }}>{title}</h2>
      {blurb !== undefined ? (
        <p className="mgBodyText" style={{ margin: 0, maxWidth: 560 }}>
          {blurb}
        </p>
      ) : null}
    </div>
  );
}
