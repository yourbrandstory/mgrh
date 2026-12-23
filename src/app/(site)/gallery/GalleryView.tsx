'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { PublicGallery, PublicGalleryCategory, PublicGalleryPhoto } from '@/lib/content';
import styles from './gallery.module.css';

const BANNER = '/images/02-about/about-hero-aerial.webp';

export default function GalleryView({ categories, photos, error }: PublicGallery) {
  const [active, setActive] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState<PublicGalleryPhoto | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const filtered = useMemo(
    () => (active === 'all' ? photos : photos.filter((photo) => photo.categoryId === active)),
    [active, photos],
  );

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

  return (
    <main className={styles.page} data-mg-no-reveal>
      <section
        className={styles.hero}
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(6, 32, 32, .96), rgba(6, 42, 42, .88) 58%, rgba(7, 54, 52, .78)), url("${BANNER}")`,
        }}
        aria-label="Gallery"
      >
        <div className={styles.heroInner}>
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Gallery</span>
          </div>
          <h1>Gallery</h1>
          <p>The hospital, its grounds and services, and the places where our team works and stays.</p>
        </div>
      </section>

      <section className={styles.content} aria-label="Hospital photo gallery">
        <div className={styles.filters} aria-label="Filter photos by category">
          <button
            type="button"
            className={active === 'all' ? styles.activeFilter : styles.filter}
            aria-pressed={active === 'all'}
            onClick={() => setActive('all')}
          >
            All photos
          </button>
          {categories.map((category: PublicGalleryCategory) => (
            <button
              type="button"
              key={category.id}
              className={active === category.id ? styles.activeFilter : styles.filter}
              aria-pressed={active === category.id}
              onClick={() => setActive(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        {error ? (
          <div className={styles.state} role="alert">
            Gallery photos could not be loaded right now. Please try again later.
          </div>
        ) : filtered.length ? (
          <div className={styles.grid}>
            {filtered.map((photo) => (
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
                <div className={styles.caption}>
                  <h2>{photo.caption || photo.title}</h2>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className={styles.state}>
            {photos.length ? 'There are no photos in this category yet.' : 'Gallery photos will be added soon.'}
          </p>
        )}
      </section>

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
            <figcaption>{selectedPhoto.caption || selectedPhoto.title}</figcaption>
          </figure>
        </div>
      ) : null}
    </main>
  );
}
