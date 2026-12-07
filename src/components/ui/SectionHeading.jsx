import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../../lib/gsap';
import { EASE_EXPO, START_ENTER, fontsReady, prefersReducedMotion } from '../../lib/motion';
import './SectionHeading.css';

/**
 * Consistent section heading pattern across every section:
 * Small tracked uppercase label ("02 / Services") above a large Cormorant Garamond H2
 * with line-masked SplitText reveal (yPercent 110 -> 0).
 */
export default function SectionHeading({
  index,
  label,
  titleId,
  children,
  align = 'left',
  className = '',
  play,
}) {
  const rootRef = useRef(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const root = rootRef.current;
      if (!root) return undefined;

      const labelEl = root.querySelector('.sh__label');
      const h2El = root.querySelector('.sh__title');

      if (prefersReducedMotion()) {
        gsap.fromTo(
          [labelEl, h2El],
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.06,
            scrollTrigger: play === undefined ? { trigger: root, start: START_ENTER, once: true } : undefined,
          },
        );
        return undefined;
      }

      if (play === false) {
        gsap.set([labelEl, h2El], { autoAlpha: 0 });
        return undefined;
      }

      let split = null;
      let cancelled = false;

      fontsReady().then(
        contextSafe(() => {
          if (cancelled || !h2El) return;
          split = SplitText.create(h2El, {
            type: 'lines',
            mask: 'lines',
          });

          gsap.set([labelEl, h2El], { autoAlpha: 1 });

          const tl = gsap.timeline({
            scrollTrigger: play === undefined ? { trigger: root, start: START_ENTER, once: true } : undefined,
          });

          tl.fromTo(labelEl, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE_EXPO }).fromTo(
            split.lines,
            { yPercent: 110 },
            { yPercent: 0, duration: 1.0, stagger: 0.08, ease: EASE_EXPO },
            '-=0.55',
          );
        }),
      );

      return () => {
        cancelled = true;
        split?.revert();
      };
    },
    { scope: rootRef, dependencies: [play] },
  );

  return (
    <div ref={rootRef} className={`sh sh--${align} ${className}`}>
      <p className="sh__label t-label">
        {index && <span className="sh__index">{index} / </span>}
        {label}
      </p>
      <h2 id={titleId} className="sh__title t-h2">
        {children}
      </h2>
    </div>
  );
}
