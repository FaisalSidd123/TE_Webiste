import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { prepareDraw } from '../../lib/draw';
import { EASE_EXPO, EASE_INOUT, prefersReducedMotion } from '../../lib/motion';
import { useScrollLock } from '../../hooks/useLenis';
import TaqwaMark from '../brand/TaqwaMark';
import './Preloader.css';

const SEEN_KEY = 'taqwa:intro-seen';

const hasSeenIntro = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
};

const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* ignore */
  }
};

const skipToExit = (tl) => {
  if (tl && tl.time() < tl.labels.exit) tl.seek('exit');
};

/**
 * Ivory Preloader:
 *  - Taqwa logo strokes draw in via stroke-dashoffset
 *  - Counter runs 0 to 100
 *  - Ivory screen wipes upward cleanly (yPercent: -100)
 */
export default function Preloader({ onReveal, onDone }) {
  const root = useRef(null);
  const tlRef = useRef(null);
  const [mode] = useState(() => (hasSeenIntro() || prefersReducedMotion() ? 'fade' : 'full'));

  useScrollLock(true);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const finish = () => {
        markSeen();
        onDone();
      };

      if (mode === 'fade') {
        gsap
          .timeline({ onComplete: finish })
          .call(onReveal, null, 0.05)
          .to(root.current, { autoAlpha: 0, duration: 0.35, ease: 'power2.out' }, 0.05);
        return;
      }

      const groundPieces = q('.tm-ground-l, .tm-ground-r');
      const roofs = q('.tm-roof-l, .tm-roof-r');
      const towers = q('.tm-tower');
      const win = q('.tm-window');
      const full = q('.tm-ground-full');
      const countEl = q('.preloader__count')[0];

      prepareDraw([...groundPieces, ...roofs, ...towers]);
      gsap.set(q('.preloader__brand-line'), { yPercent: 110 });
      gsap.set(win, { opacity: 0 });
      gsap.set(full, { opacity: 0 });

      const tl = gsap.timeline({ onComplete: finish });
      tlRef.current = tl;

      tl.to(groundPieces, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.inOut' }, 0.05)
        .to(roofs, { strokeDashoffset: 0, duration: 0.35, ease: 'power2.out' }, '>-0.08')
        .to(towers, { strokeDashoffset: 0, duration: 0.28, stagger: 0.07, ease: 'power2.inOut' }, '>-0.1')
        .to(win, { opacity: 1, duration: 0.25, ease: 'power1.out' }, '>-0.05')
        .set(full, { opacity: 1 })
        .set([...groundPieces, ...roofs], { opacity: 0 })
        .fromTo(
          q('.preloader__brand-line'),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.65, stagger: 0.06, ease: EASE_EXPO },
          '-=0.35',
        );

      const counter = { v: 0 };
      tl.to(
        counter,
        {
          v: 100,
          duration: tl.duration(),
          ease: 'power1.inOut',
          onUpdate: () => {
            if (countEl) countEl.textContent = String(Math.round(counter.v)).padStart(3, '0');
          },
        },
        0,
      );

      tl.addLabel('exit', '+=0.15')
        .call(onReveal, null, 'exit')
        .to(root.current, { yPercent: -100, duration: 0.9, ease: EASE_INOUT }, 'exit');
    },
    { scope: root },
  );

  const skip = () => skipToExit(tlRef.current);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && skipToExit(tlRef.current);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (mode === 'fade') {
    return <div ref={root} className="preloader preloader--fade" aria-hidden="true" />;
  }

  return (
    <div ref={root} className="preloader" aria-label="Loading Taqwa Enterprises">
      <div className="preloader__center">
        <div className="preloader__mark">
          <TaqwaMark split tone="light" strokeWidth={27} />
        </div>

        <div className="preloader__brand" aria-hidden="true">
          <span className="preloader__mask">
            <span className="preloader__brand-line preloader__word">TAQWA</span>
          </span>
          <span className="preloader__mask">
            <span className="preloader__brand-line preloader__sub">ENTERPRISES</span>
          </span>
        </div>
      </div>

      <div className="preloader__meta container">
        <span className="preloader__count" aria-hidden="true">
          000
        </span>
        <button type="button" className="preloader__skip" onClick={skip}>
          Skip intro
        </button>
      </div>
    </div>
  );
}
