'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react';

interface ActiveDrag {
  pointerId: number;
  fromId: string;
  startX: number;
  startY: number;
  activated: boolean;
}

/**
 * Pointer-event-based drag-and-drop reordering for both vertical lists and 2D grids.
 * Works with mouse, trackpad, pen, and touch in all directions (left, right, up, down).
 */
export function usePointerReorder({
  enabled,
  containerRef,
  onReorder,
}: {
  enabled: boolean;
  containerRef: RefObject<HTMLElement | null>;
  onReorder: (fromId: string, toId: string) => void | Promise<void>;
}) {
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const activeRef = useRef<ActiveDrag | null>(null);
  const overIdRef = useRef<string | null>(null);
  const onReorderRef = useRef(onReorder);
  onReorderRef.current = onReorder;

  const findTargetId = useCallback(
    (clientX: number, clientY: number): string | null => {
      const container = containerRef.current;
      if (!container) return null;
      const elements = document.elementsFromPoint(clientX, clientY);
      for (const el of elements) {
        if (!(el instanceof Element)) continue;
        const candidate = el.closest('[data-reorder-id]');
        if (candidate && container.contains(candidate)) {
          return candidate.getAttribute('data-reorder-id');
        }
      }
      return null;
    },
    [containerRef],
  );

  const reset = useCallback(() => {
    activeRef.current = null;
    overIdRef.current = null;
    setDragId(null);
    setOverId(null);
  }, []);

  useEffect(() => {
    if (!enabled) reset();
  }, [enabled, reset]);

  const onPointerDown = useCallback(
    (id: string) => (event: ReactPointerEvent<HTMLElement>) => {
      if (!enabled) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        /* ignore if capture unavailable */
      }
      activeRef.current = {
        pointerId: event.pointerId,
        fromId: id,
        startX: event.clientX,
        startY: event.clientY,
        activated: false,
      };
      overIdRef.current = null;
      setDragId(id);
      setOverId(null);
    },
    [enabled],
  );

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      const active = activeRef.current;
      if (!active || active.pointerId !== event.pointerId) return;
      const dx = event.clientX - active.startX;
      const dy = event.clientY - active.startY;
      if (!active.activated && Math.hypot(dx, dy) < 4) return;
      active.activated = true;

      // Auto-scroll when dragging near the top or bottom of the viewport.
      const edge = 64;
      if (event.clientY < edge) {
        window.scrollBy(0, -10);
      } else if (event.clientY > window.innerHeight - edge) {
        window.scrollBy(0, 10);
      }

      const targetId = findTargetId(event.clientX, event.clientY);
      const nextOver = targetId && targetId !== active.fromId ? targetId : null;
      if (nextOver !== overIdRef.current) {
        overIdRef.current = nextOver;
        setOverId(nextOver);
      }
    },
    [findTargetId],
  );

  const finish = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      const active = activeRef.current;
      if (!active || active.pointerId !== event.pointerId) return;
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
        /* ignore */
      }
      const target = overIdRef.current;
      const from = active.fromId;
      const didDrag = active.activated;
      reset();
      if (didDrag && target && target !== from) {
        void onReorderRef.current(from, target);
      }
    },
    [reset],
  );

  const handleProps = useCallback(
    (id: string) => ({
      onPointerDown: onPointerDown(id),
      onPointerMove,
      onPointerUp: finish,
      onPointerCancel: finish,
      style: enabled
        ? ({ touchAction: 'none', userSelect: 'none', cursor: dragId === id ? 'grabbing' : 'grab' } as const)
        : undefined,
    }),
    [dragId, enabled, finish, onPointerDown, onPointerMove],
  );

  return {
    dragId,
    overId,
    handleProps,
  };
}
