import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { prefersReducedMotion } from '../../lib/motion';

/**
 * Stacking section wrapper (.sheet).
 * When `stack` is true (on desktop >= 768px and reduced motion off):
 *  - Pins the sheet when its bottom reaches the viewport bottom (`start: 'bottom bottom'`)
 *  - Scales down from 1 -> 0.92 with `transform-origin: center top`
 *  - Keeps border-radius 32px and fades a dark scrim 0 -> 0.5
 *  - `pinSpacing: false` lets the next sheet slide smoothly up OVER it.
 */
export default function Sheet({
  children,
  stack = false,
  flatTop = false,
  zIndex = 1,
  className = '',
}) {
  const sheetRef = useRef(null);
  const scrimRef = useRef(null);

  useGSAP(
    () => {
      if (!stack || prefersReducedMotion()) return undefined;
      const el = sheetRef.current;
      const scrim = scrimRef.current;
      if (!el || !scrim) return undefined;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: 'bottom bottom',
            end: () => `+=${window.innerHeight}`,
            pin: true,
            pinSpacing: false,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          el,
          {
            scale: 0.92,
            borderRadius: '32px',
            ease: 'none',
          },
          0,
        ).to(
          scrim,
          {
            opacity: 0.5,
            ease: 'none',
          },
          0,
        );
      });

      return () => mm.revert();
    },
    { scope: sheetRef, dependencies: [stack] },
  );

  return (
    <div
      ref={sheetRef}
      className={`sheet ${flatTop ? 'sheet--flat-top' : ''} ${className}`}
      style={{ zIndex }}
    >
      {children}
      {stack && <div ref={scrimRef} className="sheet__scrim" aria-hidden="true" />}
    </div>
  );
}
