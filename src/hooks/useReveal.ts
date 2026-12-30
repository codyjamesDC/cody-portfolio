import { useEffect, useRef } from 'react';

/**
 * Adds `.visible` to every `.reveal` descendant of the returned ref the first
 * time it scrolls into view.
 *
 * Pass `contentKey` when the section swaps its content (e.g. a filter), so the
 * newly mounted `.reveal` elements are observed too.
 */
export function useReveal(contentKey?: string) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.1 }
    );

    ref.current
      ?.querySelectorAll('.reveal:not(.visible)')
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [contentKey]);

  return ref;
}
