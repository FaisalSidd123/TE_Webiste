import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../../lib/gsap';
import { DUR, EASE_EXPO, START_ENTER, STAGGER, fontsReady, prefersReducedMotion } from '../../lib/motion';

/**
 * Line-masked GSAP SplitText reveal.
 * Each line sits inside an `overflow: hidden` mask and rises from `yPercent: 110` to `0` (`expo.out`).
 * Under `prefers-reduced-motion`, falls back to a clean opacity fade.
 */
export default function RevealText({
  as: Tag = 'div',
  split = 'lines',
  children,
  className = '',
  delay = 0,
  duration = DUR.md,
  stagger,
  start = START_ENTER,
  play,
  onRevealed,
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const el = ref.current;
      if (!el) return undefined;

      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: play === false ? 0 : 1 });
        if (play !== false) {
          gsap.fromTo(
            el,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.4,
              delay,
              scrollTrigger: play === undefined ? { trigger: el, start, once: true } : undefined,
              onComplete: () => onRevealed?.(el),
            },
          );
        }
        return undefined;
      }

      if (play === false) {
        gsap.set(el, { autoAlpha: 0 });
        return undefined;
      }

      let instance = null;
      let cancelled = false;

      fontsReady().then(
        contextSafe(() => {
          if (cancelled || !el) return;
          instance = SplitText.create(el, {
            type: split === 'words' ? 'lines,words' : split === 'chars' ? 'lines,words,chars' : 'lines',
            mask: 'lines',
          });

          const targets = split === 'words' ? instance.words : split === 'chars' ? instance.chars : instance.lines;

          gsap.set(el, { autoAlpha: 1 });
          gsap.fromTo(
            targets,
            { yPercent: 110 },
            {
              yPercent: 0,
              duration,
              delay,
              ease: EASE_EXPO,
              stagger: stagger ?? STAGGER[split] ?? 0.08,
              scrollTrigger: play === undefined ? { trigger: el, start, once: true } : undefined,
              onComplete: () => {
                onRevealed?.(el);
              },
            },
          );
        }),
      );

      return () => {
        cancelled = true;
        instance?.revert();
      };
    },
    { scope: ref, dependencies: [play, split] },
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
