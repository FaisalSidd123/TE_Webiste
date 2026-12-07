import { useEffect } from 'react';
import { initLenis } from '../lib/smoothScroll';
import { ScrollTrigger } from '../lib/gsap';
import { fontsReady } from '../lib/motion';

/**
 * Connects Lenis smooth scroll to GSAP ScrollTrigger and keeps layout measurements
 * accurate after fonts & images settle.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const destroy = initLenis();
    let alive = true;

    fontsReady().then(() => {
      if (alive) ScrollTrigger.refresh();
    });

    const onLoad = () => {
      if (alive) ScrollTrigger.refresh();
    };
    window.addEventListener('load', onLoad);

    return () => {
      alive = false;
      window.removeEventListener('load', onLoad);
      destroy();
    };
  }, []);
}
