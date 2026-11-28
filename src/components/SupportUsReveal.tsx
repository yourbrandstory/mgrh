'use client';

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * One-shot reveal for Support Us content. The section is visible by default;
 * the observer only adds `visible`, which starts the animation. The flag is
 * never cleared, so content cannot flash back to opacity 0 after it appeared.
 */
export default function SupportUsReveal({
  children,
  className,
  style,
  id,
  dataSec,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  dataSec?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const shown = useRef(false);
  const [visible, setVisible] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || shown.current) return;

    const show = () => {
      if (shown.current) return;
      shown.current = true;
      setVisible(true);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      show();
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
      show();
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      show();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        show();
        io.disconnect();
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      data-sec={dataSec}
      data-mg-no-reveal=""
      data-support-animate=""
      className={`${className || ''}${visible ? ' visible' : ''}`.trim()}
      style={style}
    >
      {children}
    </section>
  );
}
