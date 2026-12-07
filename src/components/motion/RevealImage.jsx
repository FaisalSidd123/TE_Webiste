import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { START_ENTER, prefersReducedMotion } from '../../lib/motion';
import './RevealImage.css';

/**
 * Architectural image reveal:
 * clip-path inset(100% 0 0 0) -> inset(0), inner image scale 1.25 -> 1.
 * Optional scrubbed parallax (yPercent -10 -> 10) inside frame on desktop.
 */
export default function RevealImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  className = '',
  priority = false,
  parallax = false,
  play,
  delay = 0,
  duration = 1.1,
  start = START_ENTER,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const frame = ref.current;
      const img = frame?.querySelector('img');
      if (!frame || !img) return undefined;

      if (prefersReducedMotion()) {
        gsap.set(frame, { autoAlpha: play === false ? 0 : 1, clipPath: 'none' });
        gsap.set(img, { scale: 1, yPercent: 0 });
        if (play !== false) {
          gsap.fromTo(
            frame,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.4,
              delay,
              scrollTrigger: play === undefined ? { trigger: frame, start, once: true } : undefined,
            },
          );
        }
        return undefined;
      }

      gsap.set(frame, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(img, { scale: 1.25 });
      if (play === false) return undefined;

      const tl = gsap.timeline({
        delay,
        scrollTrigger: play === undefined ? { trigger: frame, start, once: true } : undefined,
      });

      tl.to(frame, { clipPath: 'inset(0% 0% 0% 0%)', duration, ease: 'power3.inOut' }).to(
        img,
        { scale: 1, duration: duration + 0.2, ease: 'expo.out' },
        0,
      );

      if (parallax) {
        const mm = gsap.matchMedia();
        mm.add('(min-width: 768px)', () => {
          gsap.fromTo(
            img,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });
      }

      return undefined;
    },
    { scope: ref, dependencies: [play, parallax] },
  );

  return (
    <div ref={ref} className={`reveal-img ${className}`} {...rest}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
      {children}
    </div>
  );
}
