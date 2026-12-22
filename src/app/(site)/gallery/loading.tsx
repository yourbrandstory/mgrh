import styles from './gallery.module.css';

export default function GalleryLoading() {
  return (
    <main className={styles.page} aria-busy="true">
      <div className={styles.hero} />
      <p className={styles.state} role="status">Loading Gallery photos…</p>
    </main>
  );
}
