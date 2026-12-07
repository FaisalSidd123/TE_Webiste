import { useEffect } from 'react';
import { scrollToTarget } from '../../lib/smoothScroll';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

/**
 * Initializes Lenis + ScrollTrigger sync and handles anchor clicks smoothly.
 */
export default function SmoothScrollProvider({ children }) {
  useSmoothScroll();

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      const hash = link?.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      scrollToTarget(target, { offset: 0 });
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return children;
}
