/** Height of the fixed navbar plus a little breathing room, in px. */
const NAV_OFFSET = 72;

/** Scrolls to a section by element id. Returns false if no such section exists. */
export function scrollToSection(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top: el.offsetTop - NAV_OFFSET,
    behavior: reduceMotion ? 'instant' : 'smooth',
  });
  return true;
}
