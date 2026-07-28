import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// In a client-side router the scroll position persists across navigations, so a
// new page can open mid-way down. Jump to the top instantly on route change
// (smooth scrolling here would animate a long way and feel sluggish), while
// in-page anchor links still get the smooth behaviour from CSS.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
