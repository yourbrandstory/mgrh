'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PublicGallery, PublicGalleryCategory } from '@/lib/content';
import styles from './gallery.module.css';

const BANNER = '/images/02-about/about-hero-aerial.webp';

export default function GalleryView({ categories, photos, error }: PublicGallery) {
  const [active, setActive] = useState('all');
  const [animTick, setAnimTick] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const chipCategories = useMemo(
    () => categories.filter((category) => photos.some((photo) => photo.categoryId === category.id)),
    [categories, photos],
  );

  const effectiveActive = useMemo(() => {
    if (active === 'all') return 'all';
    return chipCategories.some((category) => category.id === active) ? active : 'all';
  }, [active, chipCategories]);

  const filtered = useMemo(
    () =>
      effectiveActive === 'all'
        ? photos
        : photos.filter((photo) => photo.categoryId === effectiveActive),
    [effectiveActive, photos],
  );

  const total = filtered.length || 1;
  const currentPhoto = selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total]);
  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (currentPhoto === null) return;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
    };
  }, [currentPhoto !== null, closeLightbox, showPrev, showNext]); // eslint-disable-line react-hooks/exhaustive-deps

  function pickCategory(id: string) {
    setActive(id);
    setSelectedIndex(null);
    setAnimTick((tick) => tick + 1);
  }

  function openPhoto(index: number) {
    const activeElement = document.activeElement;
    returnFocusRef.current = activeElement instanceof HTMLElement ? activeElement : null;
    setSelectedIndex(index);
  }

  const animClass = animTick % 2 ? styles.a1 : styles.a2;

  return (
    <div className={styles.page} data-mg-no-reveal>
      {/* ===== TEAL HERO BANNER (height matches sitePageBanner) ===== */}
      <section className={`sitePageBanner ${styles.hero}`} aria-label="Gallery">
        <Image
          src={BANNER}
          alt=""
          fill
          sizes="100vw"
          priority
          className={styles.heroImg}
        />
        <div className={styles.heroGradient} aria-hidden="true" />
        <div data-banner-inner className={styles.heroInner}>
          <p className={`mgKeepParagraph ${styles.breadcrumb}`}>
            <Link href="/">Home</Link>
            <span aria-hidden="true">&nbsp;/&nbsp;</span>
            <span aria-current="page">Gallery</span>
          </p>
          <p className={`mgKeepParagraph ${styles.pill}`}>
            <span className={styles.pillDot} aria-hidden="true" />
            Life at the hospital
          </p>
          <h1 className={styles.heroTitle}>Gallery</h1>
          <p className={`mgKeepParagraph ${styles.heroSubtitle}`}>
            The hospital, its grounds and services, and the places where our team works and stays.
          </p>
        </div>
      </section>

      {/* ===== STICKY MENU FILTER BAR (no photo counts) ===== */}
      <div className={styles.filterBar} role="region" aria-label="Filter photos by category">
        <div className={styles.filterBarInner}>
          <span className={styles.menuLabel}>MENU</span>
          <div className={styles.filters}>
            <button
              type="button"
              className={`${styles.chip} ${effectiveActive === 'all' ? styles.chipActive : ''}`}
              aria-pressed={effectiveActive === 'all'}
              onClick={() => pickCategory('all')}
            >
              All photos
            </button>
            {chipCategories.map((category: PublicGalleryCategory) => {
              const on = effectiveActive === category.id;
              return (
                <button
                  type="button"
                  key={category.id}
                  className={`${styles.chip} ${on ? styles.chipActive : ''}`}
                  aria-pressed={on}
                  onClick={() => pickCategory(category.id)}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ===== PHOTO GRID ===== */}
      <section className={styles.content} aria-label="Hospital photo gallery">
        {error ? (
          <p className={`mgKeepParagraph ${styles.state}`} role="alert">
            Gallery photos could not be loaded right now. Please try again later.
          </p>
        ) : filtered.length ? (
          <div className={styles.grid}>
            {filtered.map((photo, index) => {
              const caption = (photo.caption || photo.title || '').trim();
              const hasCap = caption.length > 0;
              return (
                <button
                  key={`${photo.id}-${animTick}`}
                  type="button"
                  className={`${styles.tile} ${animClass}`}
                  style={{ animationDelay: `${Math.min(index * 70, 560)}ms` }}
                  aria-label={`Open photo: ${caption || 'Photo'}`}
                  onClick={() => openPhoto(index)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.url} alt={photo.alt || caption} loading="lazy" />
                  {hasCap ? (
                    <span className={styles.cap}>
                      <span className={styles.capText}>{caption}</span>
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : (
          <p className={`mgKeepParagraph ${styles.state}`}>No photos to show yet.</p>
        )}
      </section>

      {/* ===== LIGHT LIGHTBOX ===== */}
      {currentPhoto && selectedIndex !== null ? (
        <div
          className={styles.lb}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <button
            ref={closeButtonRef}
            className={`${styles.lbb} ${styles.lbClose}`}
            type="button"
            aria-label="Close photo viewer"
            onClick={closeLightbox}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F2A28" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <button
            className={`${styles.lbb} ${styles.lbPrev}`}
            type="button"
            aria-label="Previous photo"
            onClick={showPrev}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F2A28" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            className={`${styles.lbb} ${styles.lbNext}`}
            type="button"
            aria-label="Next photo"
            onClick={showNext}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F2A28" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={currentPhoto.id}
            className={styles.lbBig}
            src={currentPhoto.url}
            alt={currentPhoto.alt || currentPhoto.caption || currentPhoto.title || 'Photo'}
          />
          <div className={styles.lbMeta}>
            <p className={`mgKeepParagraph ${styles.lbCaption}`}>
              {currentPhoto.caption || currentPhoto.title || 'Photo'}
            </p>
            <p className={`mgKeepParagraph ${styles.lbCount}`}>
              {selectedIndex + 1} of {filtered.length}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
