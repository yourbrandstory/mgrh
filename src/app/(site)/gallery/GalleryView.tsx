'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { PublicGallery, PublicGalleryCategory } from '@/lib/content';
import styles from './gallery.module.css';

const BANNER = '/images/02-about/about-hero-aerial.webp';

export default function GalleryView({ categories, photos, error }: PublicGallery) {
  const [active, setActive] = useState('all');
  const filtered = useMemo(
    () => (active === 'all' ? photos : photos.filter((photo) => photo.categoryId === active)),
    [active, photos],
  );

  return (
    <main className={styles.page} data-mg-no-reveal>
      <section
        className={styles.hero}
        style={{ backgroundImage: `linear-gradient(90deg, rgba(6, 94, 86, .82), rgba(7, 126, 118, .48)), url("${BANNER}")` }}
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
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.url} alt={photo.alt || photo.title} loading="lazy" />
                <div className={styles.caption}>
                  <span>{photo.categoryName}</span>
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
    </main>
  );
}
