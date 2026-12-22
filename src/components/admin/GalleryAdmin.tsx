'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  addGalleryCategory,
  deleteGalleryCategory,
  deleteGalleryPhoto,
  loadGallery,
  reorderGalleryCategories,
  reorderGalleryPhotos,
  saveGalleryPhoto,
  setGalleryPhotoStatus,
  updateGalleryCategory,
} from '@/lib/admin/store';
import type { AdminGalleryData, GalleryPhotoRecord, Photo, Status } from '@/lib/admin/types';
import Drawer from './Drawer';
import Icon from './Icon';
import ImageField from './ImageField';
import { PH } from './ImageEditor';
import PageHead from './PageHead';
import Tabs from './Tabs';
import { errorMessage, useAdmin } from './AdminProvider';

type PhotoDraft = Omit<GalleryPhotoRecord, 'id'> & { id: string | null };
type GalleryTab = 'photos' | 'categories';

function blankPhoto(data: AdminGalleryData): PhotoDraft {
  return {
    id: null,
    categoryId: data.categories[0]?.id || '',
    title: '',
    caption: '',
    alt: '',
    photo: null,
    status: 'draft',
    order: data.photos.length,
    createdAt: '',
    updatedAt: '',
  };
}

export default function GalleryAdmin({ initialTab }: { initialTab: string }) {
  const admin = useAdmin();
  const [data, setData] = useState<AdminGalleryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<GalleryTab>(initialTab === 'categories' ? 'categories' : 'photos');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [editor, setEditor] = useState<{ isNew: boolean; photo: PhotoDraft } | null>(null);
  const [categoryName, setCategoryName] = useState('');
  const [editingCategory, setEditingCategory] = useState<{ id: string; name: string } | null>(null);
  const [savingCategory, setSavingCategory] = useState(false);
  const [draggedPhotoId, setDraggedPhotoId] = useState<string | null>(null);
  const [draggedCategoryId, setDraggedCategoryId] = useState<string | null>(null);
  const isAdmin = admin.user?.role === 'Admin';

  const refresh = useCallback(async () => {
    try {
      setError('');
      setData(await loadGallery());
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const visiblePhotos = useMemo(() => {
    if (!data) return [];
    const query = search.trim().toLowerCase();
    return data.photos.filter((photo) => {
      const matchesCategory = categoryFilter === 'all' || photo.categoryId === categoryFilter;
      const matchesSearch =
        !query || photo.caption.toLowerCase().includes(query) || photo.title.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [categoryFilter, data, search]);

  const showError = (failure: unknown) => admin.toast(errorMessage(failure), 'err');

  const reorderPhotos = async (ordered: GalleryPhotoRecord[]) => {
    if (!data) return;
    try {
      await reorderGalleryPhotos(ordered.map((photo) => photo.id));
      await refresh();
    } catch (failure) {
      showError(failure);
    }
  };

  const movePhoto = (id: string, direction: -1 | 1) => {
    if (!data) return;
    // Swap with the neighbour on screen, which may not be adjacent when filtered.
    const position = visiblePhotos.findIndex((photo) => photo.id === id);
    const neighbour = visiblePhotos[position + direction];
    const index = data.photos.findIndex((photo) => photo.id === id);
    const nextIndex = data.photos.findIndex((photo) => photo.id === neighbour?.id);
    if (index < 0 || nextIndex < 0) return;
    const ordered = data.photos.slice();
    [ordered[index], ordered[nextIndex]] = [ordered[nextIndex], ordered[index]];
    void reorderPhotos(ordered);
  };

  const reorderCategories = async (ordered: AdminGalleryData['categories']) => {
    try {
      await reorderGalleryCategories(ordered.map((category) => category.id));
      await refresh();
    } catch (failure) {
      showError(failure);
    }
  };

  const saveCategory = async () => {
    const name = categoryName.trim();
    if (!name) {
      admin.toast('Enter a category name.', 'err');
      return;
    }
    setSavingCategory(true);
    try {
      await addGalleryCategory(name);
      setCategoryName('');
      await refresh();
      admin.toast('Category added.');
    } catch (failure) {
      showError(failure);
    } finally {
      setSavingCategory(false);
    }
  };

  const saveCategoryEdit = async () => {
    if (!editingCategory) return;
    const name = editingCategory.name.trim();
    if (!name) {
      admin.toast('Enter a category name.', 'err');
      return;
    }
    setSavingCategory(true);
    try {
      await updateGalleryCategory(editingCategory.id, name);
      setEditingCategory(null);
      await refresh();
      admin.toast('Category updated.');
    } catch (failure) {
      showError(failure);
    } finally {
      setSavingCategory(false);
    }
  };

  const removeCategory = async (category: NonNullable<AdminGalleryData>['categories'][number]) => {
    const confirmed = await admin.confirm({
      title: 'Delete this category?',
      text: category.photoCount
        ? 'Move its photos to another category before deleting it.'
        : 'This cannot be undone.',
      ok: 'Delete category',
      danger: true,
    });
    if (!confirmed) return;
    try {
      await deleteGalleryCategory(category.id);
      await refresh();
      admin.toast('Category deleted.');
    } catch (failure) {
      showError(failure);
    }
  };

  const removePhoto = async (photo: GalleryPhotoRecord) => {
    const confirmed = await admin.confirm({
      title: 'Delete this photo?',
      text: `"${photo.title}" will be removed from the Gallery. This cannot be undone.`,
      ok: 'Delete photo',
      danger: true,
    });
    if (!confirmed) return;
    try {
      await deleteGalleryPhoto(photo.id);
      await refresh();
      admin.toast('Photo deleted.');
    } catch (failure) {
      showError(failure);
    }
  };

  const togglePhoto = async (photo: GalleryPhotoRecord) => {
    const status: Status = photo.status === 'published' ? 'draft' : 'published';
    try {
      await setGalleryPhotoStatus(photo.id, status);
      await refresh();
      admin.toast(status === 'published' ? 'Photo is now visible on the website.' : 'Photo hidden from the website.');
    } catch (failure) {
      showError(failure);
    }
  };

  const canChangeStatus = () => isAdmin || data?.editorsCanPublish === true;

  if (loading) {
    return (
      <>
        <PageHead title="Gallery" sub="Photos shown on the Gallery page, in the same grid as the website." />
        <p className="gal-state" role="status">Loading Gallery…</p>
      </>
    );
  }

  return (
    <>
      <PageHead
        title="Gallery"
        sub="Photos shown on the Gallery page, in the same grid as the website."
        action={
          <div className="gal-head-actions">
            <Link className="btn" href="/gallery" target="_blank" rel="noreferrer">View on website</Link>
            {tab === 'photos' ? (
              <button
                className="btn pri"
                type="button"
                disabled={!data?.categories.length}
                onClick={() => data && setEditor({ isNew: true, photo: blankPhoto(data) })}
              >
                <Icon name="plus" size={16} /> Add photo
              </button>
            ) : null}
          </div>
        }
      />
      {error ? (
        <div className="err" role="alert">
          {error}
          <button className="btn sm" type="button" onClick={() => void refresh()}>Retry</button>
        </div>
      ) : null}
      <Tabs
        items={[['photos', 'Photos'], ['categories', 'Categories']]}
        current={tab}
        onSelect={(value) => setTab(value as GalleryTab)}
      />

      {tab === 'photos' ? (
        <section className="gal-panel" aria-label="Gallery photos">
          <div className="gal-tools">
            <label className="gal-search">
              <span className="sr-only">Search by caption</span>
              <input
                type="search"
                placeholder="Search by caption"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <div className="gal-filters" aria-label="Filter by category">
              <button
                type="button"
                className={categoryFilter === 'all' ? 'gal-filter active' : 'gal-filter'}
                onClick={() => setCategoryFilter('all')}
              >
                All photos
              </button>
              {data?.categories.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className={categoryFilter === category.id ? 'gal-filter active' : 'gal-filter'}
                  onClick={() => setCategoryFilter(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {!data?.categories.length ? (
            <div className="gal-state">
              Add a category before you add photos. <button className="btn sm" type="button" onClick={() => setTab('categories')}>Manage categories</button>
            </div>
          ) : !visiblePhotos.length ? (
            <div className="gal-state">
              {data.photos.length ? 'No photos match your search or category.' : 'No photos yet. Add a photo to get started.'}
            </div>
          ) : (
            <div className="gal-admin-grid">
              {visiblePhotos.map((photo, index) => {
                const category = data.categories.find((item) => item.id === photo.categoryId);
                return (
                  <article
                    className="gal-admin-card"
                    key={photo.id}
                    draggable
                    onDragStart={() => setDraggedPhotoId(photo.id)}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={() => {
                      if (!draggedPhotoId || draggedPhotoId === photo.id || !data) return;
                      const ordered = data.photos.slice();
                      const from = ordered.findIndex((item) => item.id === draggedPhotoId);
                      const to = ordered.findIndex((item) => item.id === photo.id);
                      const [moved] = ordered.splice(from, 1);
                      ordered.splice(to, 0, moved);
                      setDraggedPhotoId(null);
                      void reorderPhotos(ordered);
                    }}
                    onDragEnd={() => setDraggedPhotoId(null)}
                  >
                    <div className="gal-admin-image">
                      {photo.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={photo.photo.out} alt={photo.alt || photo.title} />
                      ) : <span>Image unavailable</span>}
                      <button
                        type="button"
                        className="gal-drag"
                        aria-label={`Reorder ${photo.title}`}
                        title="Drag to reorder"
                      >
                        <Icon name="drag" size={18} />
                      </button>
                      <span className={photo.status === 'published' ? 'gal-status visible' : 'gal-status'}>
                        {photo.status === 'published' ? 'Visible' : 'Hidden'}
                      </span>
                    </div>
                    <div className="gal-admin-info">
                      <div className="gal-admin-title">
                        <div>
                          <h3>{photo.title}</h3>
                          <p>{photo.caption || 'No caption'}</p>
                        </div>
                        <span className="gal-category-label">{category?.name || 'Uncategorised'}</span>
                      </div>
                      <div className="gal-admin-actions">
                        <button
                          className="ibtn"
                          type="button"
                          aria-label={photo.status === 'published' ? 'Hide photo' : 'Show photo'}
                          title={photo.status === 'published' ? 'Hide photo' : 'Show photo'}
                          disabled={!canChangeStatus()}
                          onClick={() => void togglePhoto(photo)}
                        >
                          <Icon name="eye" size={18} />
                        </button>
                        <button className="ibtn" type="button" aria-label="Move photo up" disabled={index === 0} onClick={() => movePhoto(photo.id, -1)}>
                          <Icon name="up" size={18} />
                        </button>
                        <button className="ibtn" type="button" aria-label="Move photo down" disabled={index === visiblePhotos.length - 1} onClick={() => movePhoto(photo.id, 1)}>
                          <Icon name="down" size={18} />
                        </button>
                        <button
                          className="ibtn"
                          type="button"
                          aria-label="Edit photo"
                          onClick={() => setEditor({ isNew: false, photo: { ...photo } })}
                        >
                          <Icon name="edit" size={18} />
                        </button>
                        {isAdmin ? (
                          <button className="ibtn dng" type="button" aria-label="Delete photo" onClick={() => void removePhoto(photo)}>
                            <Icon name="trash" size={18} />
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        <section className="gal-panel gal-categories" aria-label="Gallery categories">
          <p className="hint">Categories organize photos on the website. Photos in a category must be moved before that category can be deleted.</p>
          {isAdmin ? (
            <form
              className="gal-add-category"
              onSubmit={(event) => {
                event.preventDefault();
                void saveCategory();
              }}
            >
              <input
                type="text"
                aria-label="New category name"
                placeholder="New category name"
                value={categoryName}
                onChange={(event) => setCategoryName(event.target.value)}
                maxLength={80}
              />
              <button className="btn pri" type="submit" disabled={savingCategory}>
                <Icon name="plus" size={16} /> Add category
              </button>
            </form>
          ) : (
            <p className="gal-state">Only administrators can manage categories.</p>
          )}
          {!data?.categories.length ? <p className="gal-state">No categories have been added.</p> : null}
          <div className="gal-category-list">
            {data?.categories.map((category, index) => (
              <div
                key={category.id}
                className="gal-category-row"
                draggable={isAdmin}
                onDragStart={() => setDraggedCategoryId(category.id)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => {
                  if (!isAdmin || !draggedCategoryId || draggedCategoryId === category.id || !data) return;
                  const ordered = data.categories.slice();
                  const from = ordered.findIndex((item) => item.id === draggedCategoryId);
                  const to = ordered.findIndex((item) => item.id === category.id);
                  const [moved] = ordered.splice(from, 1);
                  ordered.splice(to, 0, moved);
                  setDraggedCategoryId(null);
                  void reorderCategories(ordered);
                }}
                onDragEnd={() => setDraggedCategoryId(null)}
              >
                <Icon name="drag" size={18} />
                {editingCategory?.id === category.id ? (
                  <input
                    aria-label="Category name"
                    value={editingCategory.name}
                    onChange={(event) => setEditingCategory({ ...editingCategory, name: event.target.value })}
                    maxLength={80}
                  />
                ) : <strong>{category.name}</strong>}
                <span>{category.photoCount} {category.photoCount === 1 ? 'photo' : 'photos'}</span>
                {isAdmin ? (
                  <div className="gal-category-actions">
                    {editingCategory?.id === category.id ? (
                      <>
                        <button className="btn sm pri" type="button" disabled={savingCategory} onClick={() => void saveCategoryEdit()}>Save</button>
                        <button className="btn sm" type="button" onClick={() => setEditingCategory(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button className="ibtn" type="button" aria-label="Move category up" disabled={index === 0} onClick={() => {
                          const ordered = data!.categories.slice();
                          [ordered[index - 1], ordered[index]] = [ordered[index], ordered[index - 1]];
                          void reorderCategories(ordered);
                        }}>
                          <Icon name="up" size={18} />
                        </button>
                        <button className="ibtn" type="button" aria-label="Move category down" disabled={index === data.categories.length - 1} onClick={() => {
                          const ordered = data!.categories.slice();
                          [ordered[index], ordered[index + 1]] = [ordered[index + 1], ordered[index]];
                          void reorderCategories(ordered);
                        }}>
                          <Icon name="down" size={18} />
                        </button>
                        <button className="ibtn" type="button" aria-label="Edit category" onClick={() => setEditingCategory({ id: category.id, name: category.name })}>
                          <Icon name="edit" size={18} />
                        </button>
                        <button
                          className="ibtn dng"
                          type="button"
                          aria-label="Delete category"
                          title={category.photoCount ? 'Move its photos before deleting' : 'Delete category'}
                          disabled={category.photoCount > 0}
                          onClick={() => void removeCategory(category)}
                        >
                          <Icon name="trash" size={18} />
                        </button>
                      </>
                    )}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      )}

      {editor && data ? (
        <PhotoEditor
          key={editor.photo.id || 'new'}
          isNew={editor.isNew}
          draft={editor.photo}
          categories={data.categories}
          canPublish={isAdmin || data.editorsCanPublish}
          onClose={() => setEditor(null)}
          onSave={async (photo) => {
            await saveGalleryPhoto(photo);
            await refresh();
          }}
        />
      ) : null}
    </>
  );
}

function PhotoEditor({
  isNew,
  draft: initialDraft,
  categories,
  canPublish,
  onClose,
  onSave,
}: {
  isNew: boolean;
  draft: PhotoDraft;
  categories: AdminGalleryData['categories'];
  canPublish: boolean;
  onClose: () => void;
  onSave: (draft: PhotoDraft) => Promise<void>;
}) {
  const [draft, setDraft] = useState<PhotoDraft>(() => ({ ...initialDraft }));
  const [initial] = useState(() => JSON.stringify(draft));
  const update = <K extends keyof PhotoDraft>(key: K, value: PhotoDraft[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  const buttons = isNew
    ? canPublish
      ? [{ label: 'Save as draft', status: 'draft' as const }, { label: 'Publish', status: 'published' as const }]
      : [{ label: 'Save as draft', status: 'draft' as const }]
    : [
        { label: 'Save changes' },
        ...(canPublish
          ? [
              { label: 'Save as draft', status: 'draft' as const },
              { label: 'Publish', status: 'published' as const },
            ]
          : []),
      ];

  return (
    <Drawer
      title={isNew ? 'Add a photo' : 'Edit photo'}
      draft={draft}
      initial={initial}
      buttons={buttons}
      validate={(value) =>
        !value.title.trim()
          ? 'Enter a photo title.'
          : !value.categoryId
            ? 'Choose a category.'
            : !value.photo
              ? 'Add a photo.'
              : null
      }
      onSave={async (value, status) => {
        await onSave({ ...value, id: value.id || null, status: status || value.status });
      }}
      onClose={onClose}
    >
      <div className="fld">
        <label htmlFor="gal-title">Title</label>
        <input id="gal-title" type="text" maxLength={120} value={draft.title} onChange={(event) => update('title', event.target.value)} />
      </div>
      <div className="fld">
        <label htmlFor="gal-caption">Caption</label>
        <textarea id="gal-caption" rows={3} maxLength={300} value={draft.caption} onChange={(event) => update('caption', event.target.value)} />
      </div>
      <div className="fld">
        <label htmlFor="gal-category">Category</label>
        <select id="gal-category" value={draft.categoryId} onChange={(event) => update('categoryId', event.target.value)}>
          {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
        </select>
      </div>
      <div className="fld">
        <label htmlFor="gal-alt">Image description (optional)</label>
        <input id="gal-alt" type="text" maxLength={250} value={draft.alt} onChange={(event) => update('alt', event.target.value)} />
      </div>
      <ImageField
        label="Photo"
        hint={PH}
        type="gallery"
        photo={draft.photo}
        title={draft.title || 'Gallery photo'}
        subtitle={draft.caption}
        onChange={(photo: Photo | null) => {
          update('photo', photo);
          if (photo?.alt && !draft.alt) update('alt', photo.alt);
        }}
      />
    </Drawer>
  );
}
