// Global motion language: slow, architectural, never bouncy.
export const EASE_OUT = 'expo.out';
export const EASE_INOUT = 'power3.inOut';
export const EASE_EXPO = 'expo.out';

export const DUR = { sm: 0.8, md: 1.0, lg: 1.2 };
export const STAGGER = { chars: 0.04, words: 0.06, lines: 0.08, cards: 0.08 };

/** Vertical reveal distance in px */
export const REVEAL_Y = 48;

/** Default ScrollTrigger start for "on enter" reveals. */
export const START_ENTER = 'top 86%';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Resolves once web fonts are loaded so SplitText measures real glyphs. */
export const fontsReady = () =>
  typeof document !== 'undefined' && document.fonts ? document.fonts.ready : Promise.resolve();
