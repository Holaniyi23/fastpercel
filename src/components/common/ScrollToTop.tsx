import { useScrollToTop } from '@/hooks/useScrollToTop';

/** Handles scroll-to-top on route change. Rendered once in the layout. */
export function ScrollToTop() {
  useScrollToTop();
  return null;
}