'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { PublicGallery, PublicGalleryPhoto } from '@/lib/content';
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
] as const;

export default function GalleryView({ categories, photos, error }: PublicGallery) {
  const [selectedPhoto, setSelectedPhoto] = useState<PublicGalleryPhoto | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const sections = useMemo(
    () =>
      GALLERY_SECTIONS.map((section, index) => {
        const category = categories.find(
          (item) => item.name.trim().toLowerCase() === section.categoryName,
        );
        return {
          ...section,
          photos: category ? photos.filter((photo) => photo.categoryId === category.id) : [],
          background: index % 2 === 0 ? '#FFFFFF' : '#F7FBFA',
          bandBackground: index % 2 === 0 ? '#F1F8F6' : '#E9F4F1',
        };
      }),
    [categories, photos],
  );
  const jumps = sections.map(({ id, title }) => ({ id, label: title, soon: false }));

  useEffect(() => {
    if (!selectedPhoto) return;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
    };
  }, [selectedPhoto]);

  function openPhoto(photo: PublicGalleryPhoto) {
    const activeElement = document.activeElement;
    returnFocusRef.current = activeElement instanceof HTMLElement ? activeElement : null;
    setSelectedPhoto(photo);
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
          style={{ background: section.background }}
        >
          <div style={{ maxWidth: 1800, margin: '0 auto', padding: '40px var(--page-pad) 44px' }}>
            <FacilitiesGroupHeading title={section.title} bandBg={section.bandBackground} />
            {!error && section.photos.length ? (
              <div className={styles.grid}>
                {section.photos.map((photo) => (
                  <article className={styles.card} key={photo.id}>
                    <button
                      type="button"
                      className={styles.imageButton}
                      aria-label={`View ${photo.caption || photo.title} larger`}
                      onClick={() => openPhoto(photo)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={photo.url} alt={photo.alt || photo.title} loading="lazy" />
                    </button>
                    {photo.caption || photo.title ? (
                      <div className={styles.caption}>
                        <h3>{photo.caption || photo.title}</h3>
                      </div>
                    ) : null}
                  </article>
                ))}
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

      {selectedPhoto ? (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Expanded gallery photo"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedPhoto(null);
          }}
        >
          <button
            ref={closeButtonRef}
            className={styles.lightboxClose}
            type="button"
            aria-label="Close enlarged photo"
            onClick={() => setSelectedPhoto(null)}
          >
            Close
          </button>
          <figure className={styles.lightboxFigure}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.lightboxImage}
              src={selectedPhoto.url}
              alt={selectedPhoto.alt || selectedPhoto.title}
            />
            <figcaption className={styles.lightboxCaption}>
              {selectedPhoto.caption || selectedPhoto.title}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </div>
  );
}
