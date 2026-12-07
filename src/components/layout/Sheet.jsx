import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { prefersReducedMotion } from '../../lib/motion';

/**
 * Stacking section wrapper (.sheet).
 * NOTE: No static CSS `will-change: transform` so child `position: fixed` pins
 * (Hero, Services, Process) always pin cleanly to the real browser viewport.
 */
export default function Sheet({
  children,
  stack = false,
  flatTop = false,
  bg,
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
            refreshPriority: -1,
            invalidateOnRefresh: true,
            onLeaveBack: () => {
              gsap.set(el, { clearProps: 'transform' });
            },
          },
        });

        tl.fromTo(
          el,
          { scale: 1 },
          { scale: 0.92, borderRadius: '32px', ease: 'none', immediateRender: false },
          0,
        ).fromTo(
          scrim,
          { opacity: 0 },
          { opacity: 0.5, ease: 'none', immediateRender: false },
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
      style={{ zIndex, background: bg }}
    >
      {children}
      {stack && <div ref={scrimRef} className="sheet__scrim" aria-hidden="true" />}
    </div>
  );
}
