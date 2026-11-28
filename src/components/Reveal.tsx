import type { ElementType, ReactNode } from 'react';

/**
 * Legacy wrapper kept for the disabled home page. It no longer owns an
 * observer or hides content; the site's single shared reveal system handles
 * anything marked `data-mg-card`.
 */
export default function Reveal({
  as: Tag = 'section',
  className = '',
  children,
  id,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <Tag id={id} data-mg-card="" className={className}>
      {children}
    </Tag>
  );
}
