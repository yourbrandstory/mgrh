'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { PublicGallery } from '@/lib/content';
import FacilitiesGroupHeading from '../facilities/FacilitiesGroupHeading';
import FacilitiesJumpBar from '../facilities/FacilitiesJumpBar';
import facilitiesStyles from '../facilities/facilities.module.css';
import styles from './gallery.module.css';

const BANNER = '/images/02-about/about-hero-aerial.webp';
const GALLERY_SECTIONS = [
  { id: 'gallery-hospital', title: 'The Hospital', categoryName: 'the hospital' },
  { id: 'gallery-services', title: 'Services', categoryName: 'services' },
  { id: 'gallery-our-donors', title: 'Our Donors', categoryName: 'our donors' },
  { id: 'gallery-staff-residences', title: 'Staff & Residences', categoryName: 'staff & residences' },
];

export default function GalleryView({ categories, photos, error }: PublicGallery) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const sections = useMemo(() => {
    const normalise = (name: string) => name.trim().toLowerCase();
    const fixed = GALLERY_SECTIONS.map(({ id, title, categoryName }) => {
      const category = categories.find((item) => normalise(item.name) === categoryName);
      return {
        id,
        title,
        photos: category ? photos.filter((photo) => photo.categoryId === category.id) : [],
      };
    });
    // Categories added later from the admin panel still get their own section.
    const extra = categories
      .filter((item) => !GALLERY_SECTIONS.some((s) => s.categoryName === normalise(item.name)))
      .map((item) => ({
        id: `gallery-${item.id}`,
        title: item.name,
        photos: photos.filter((photo) => photo.categoryId === item.id),
      }))
      .filter((section) => section.photos.length > 0);
    return [...fixed, ...extra];
  }, [categories, photos]);

  const jumps = sections.map(({ id, title }) => ({ id, label: title, soon: false }));
  const ordered = useMemo(() => sections.flatMap((section) => section.photos), [sections]);
  const total = ordered.length;
  const currentPhoto = selectedIndex !== null ? ordered[selectedIndex] ?? null : null;
  const isOpen = currentPhoto !== null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null || !total ? null : (prev - 1 + total) % total));
  }, [total]);
  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null || !total ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    return () => {
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeLightbox, showPrev, showNext]);

  function openPhoto(id: (typeof ordered)[number]['id']) {
    const activeElement = document.activeElement;
    returnFocusRef.current = activeElement instanceof HTMLElement ? activeElement : null;
    setSelectedIndex(ordered.findIndex((photo) => photo.id === id));
  }

  const pageStyle = { '--facilities-anchor-offset': '211px' } as CSSProperties;

  return (
    <div
      className={`${styles.page} ${facilitiesStyles.page}`}
      data-mg-no-reveal
      data-facilities-page
      style={pageStyle}
    >
      <section className={`sitePageBanner ${styles.hero}`} aria-label="Gallery">
        <Image
          src={BANNER}
          alt=""
          fill
          sizes="100vw"
          priority
          className={styles.heroImg}
          style={{ zIndex: 1 }}
        />
        <div
          className="siteBannerOverlay"
          style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}
          aria-hidden="true"
        />
        <div
          data-banner-inner
          className={facilitiesStyles.heroInner}
          style={{ position: 'relative', zIndex: 3, maxWidth: 1800, margin: '0 auto', padding: '0 var(--page-pad)' }}
        >
          <div
            className="siteBannerKicker"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              letterSpacing: '0.12em',
              fontWeight: 500,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.74)',
              marginBottom: 12,
              flexWrap: 'wrap',
            }}
          >
            <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
            <span aria-hidden="true" style={{ opacity: 0.5 }}>/</span>
            <span aria-current="page" style={{ color: 'rgba(255,255,255,0.6)' }}>Gallery</span>
          </div>
          <div
            className="siteBannerKicker"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(255,255,255,0.16)',
              border: '1px solid rgba(255,255,255,0.28)',
              color: '#EAF7F4',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '7px 15px',
              borderRadius: '999px',
            }}
          >
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C7EDE6' }} />
            Life at the hospital
          </div>
          <div style={{ maxWidth: 760 }}>
            <h1 className="siteBannerTitle" style={{ margin: '0 0 12px', color: '#ffffff' }}>
              Gallery
            </h1>
            <p className="siteBannerTagline">
              The hospital, its grounds and services, and the places where our team works and stays.
            </p>
          </div>
        </div>
      </section>

      <FacilitiesJumpBar jumps={jumps} />

      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          data-sec={section.id}
          className={facilitiesStyles.anchorSection}
          style={{ background: index % 2 === 0 ? '#FFFFFF' : '#F7FBFA' }}
        >
          <div style={{ maxWidth: 1800, margin: '0 auto', padding: '40px var(--page-pad) 44px' }}>
            <FacilitiesGroupHeading title={section.title} bandBg={index % 2 === 0 ? '#F1F8F6' : '#E9F4F1'} />
            {!error && section.photos.length ? (
              <div className={styles.grid}>
                {section.photos.map((photo) => {
                  const caption = (photo.caption || photo.title || '').trim();
                  return (
                    <button
                      type="button"
                      key={photo.id}
                      className={styles.tile}
                      aria-label={`Open photo: ${caption || 'Photo'}`}
                      onClick={() => openPhoto(photo.id)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={photo.url} alt={photo.alt || caption} loading="lazy" />
                      {caption ? (
                        <span className={styles.cap}>
                          <span className={styles.capText}>{caption}</span>
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
            {error && index === 0 ? (
              <p className={`mgBodyText ${styles.state}`} role="alert">
                Gallery photos could not be loaded right now. Please try again later.
              </p>
            ) : null}
          </div>
        </section>
      ))}

      {!error && photos.length === 0 ? (
        <div className={styles.emptyState}>
          <p className="mgBodyText">Gallery photos will be added soon.</p>
        </div>
      ) : null}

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
          <button className={`${styles.lbb} ${styles.lbPrev}`} type="button" aria-label="Previous photo" onClick={showPrev}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F2A28" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button className={`${styles.lbb} ${styles.lbNext}`} type="button" aria-label="Next photo" onClick={showNext}>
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
              {selectedIndex + 1} of {total}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
