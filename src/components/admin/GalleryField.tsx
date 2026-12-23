'use client';

import { useRef } from 'react';
import { useImageEditor } from './ImageEditor';
import Icon from './Icon';
import { usePointerReorder } from './usePointerReorder';
import type { Photo } from '@/lib/admin/types';

export default function GalleryField({
  photos,
  title,
  subtitle,
  hideEmpty,
  onChange,
}: {
  photos: Photo[];
  title: string;
  subtitle: string;
  hideEmpty?: boolean;
  onChange: (photos: Photo[]) => void;
}) {
  const { editImage } = useImageEditor();
  const gridRef = useRef<HTMLDivElement>(null);

  const dnd = usePointerReorder({
    enabled: photos.length > 1,
    containerRef: gridRef,
    onReorder: (fromId, toId) => {
      const from = Number(fromId);
      const to = Number(toId);
      if (!Number.isInteger(from) || !Number.isInteger(to) || from === to) return;
      if (from < 0 || to < 0 || from >= photos.length || to >= photos.length) return;
      const next = photos.slice();
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      onChange(next);
    },
  });

  const adjust = async (index: number) => {
    const result = await editImage({ img: photos[index], type: 'gallery', title, subtitle });
    if (!result) return;
    const next = photos.slice();
    next[index] = result as Photo;
    onChange(next);
  };

  if (!photos.length) {
    return hideEmpty ? null : <div className="empty">No gallery photos yet.</div>;
  }

  return (
    <div className="gal" ref={gridRef}>
      {photos.map((photo, index) => {
        const id = String(index);
        return (
          <div
            className={`gi${dnd.dragId === id ? ' dragging' : ''}${dnd.overId === id ? ' over' : ''}`}
            key={photo.id || `${photo.out.slice(0, 24)}-${index}`}
            data-reorder-id={id}
          >
            <img src={photo.out} alt={photo.alt} draggable={false} />
            <div>
              <button
                className="ibtn gi-drag"
                type="button"
                aria-label={`Drag to reorder photo ${index + 1}`}
                title="Drag to reorder"
                {...dnd.handleProps(id)}
              >
                <Icon name="drag" size={15} />
              </button>
              <button className="ibtn" type="button" aria-label="Adjust photo" onClick={() => void adjust(index)}>
                <Icon name="edit" size={15} />
              </button>
              <button
                className="ibtn"
                type="button"
                aria-label="Remove photo"
                onClick={() => onChange(photos.filter((_, position) => position !== index))}
              >
                <Icon name="trash" size={15} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
