import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { isFinePointer, prefersReducedMotion } from '../../lib/motion';
import Icon from '../ui/Icon';
import './MagneticButton.css';

/**
 * Architectural Pill CTA Button (56px height, radius 999px).
 * Pulls gently toward the cursor within a 40px radius on desktop.
 * Variants: 'primary' (--ink bg / --ivory text) | 'gold' (--gold-grad bg / --ink text, for dark sections) | 'outline'
 */
export default function MagneticButton({
  href,
  variant = 'primary',
  arrow = true,
  strength = 0.25,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const el = ref.current;
      if (!el || !isFinePointer() || prefersReducedMotion()) return undefined;

      const label = el.querySelector('.mbtn__label');
      const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'expo.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'expo.out' });
      const lxTo = gsap.quickTo(label, 'x', { duration: 0.55, ease: 'expo.out' });
      const lyTo = gsap.quickTo(label, 'y', { duration: 0.55, ease: 'expo.out' });

      let active = false;

      const onMove = contextSafe((e) => {
        const r = el.getBoundingClientRect();
        const pad = 40;
        const inHalo =
          e.clientX >= r.left - pad &&
          e.clientX <= r.right + pad &&
          e.clientY >= r.top - pad &&
          e.clientY <= r.bottom + pad;

        if (inHalo) {
          active = true;
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          xTo(dx * strength);
          yTo(dy * strength);
          lxTo(dx * strength * 0.35);
          lyTo(dy * strength * 0.35);
        } else if (active) {
          active = false;
          xTo(0);
          yTo(0);
          lxTo(0);
          lyTo(0);
        }
      });

      window.addEventListener('pointermove', onMove, { passive: true });
      return () => {
        window.removeEventListener('pointermove', onMove);
      };
    },
    { scope: ref, dependencies: [strength] },
  );

  const Tag = href ? 'a' : 'button';
  const typeProp = href ? {} : { type: rest.type ?? 'button' };

  return (
    <Tag ref={ref} href={href} className={`mbtn mbtn--${variant} ${className}`} data-cursor="link" {...typeProp} {...rest}>
      <span className="mbtn__fill" aria-hidden="true" />
      <span className="mbtn__label">
        <span>{children}</span>
        {arrow && <Icon name="arrowRight" size={16} strokeWidth={1.5} className="mbtn__arrow" />}
      </span>
    </Tag>
  );
}
