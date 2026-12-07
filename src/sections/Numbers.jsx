import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { EASE_EXPO, EASE_INOUT, prefersReducedMotion } from '../lib/motion';
import Counter from '../components/motion/Counter';
import './Numbers.css';

const STATS = [
  { value: 500, suffix: '+', label: 'Properties Advised' },
  { value: 350, suffix: '+', label: 'Families & Investors' },
  { value: 12, suffix: '', label: 'Years Market Expertise' },
  { value: 100, suffix: '%', label: 'Documented Deals' },
];

export default function Numbers() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return undefined;
      const q = gsap.utils.selector(root);

      if (prefersReducedMotion()) {
        gsap.fromTo(
          q('.stats__line, .stats__tick, .stats__item'),
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.4,
            scrollTrigger: { trigger: root, start: 'top 85%', once: true },
          },
        );
        return undefined;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 82%',
          once: true,
        },
      });

      tl.fromTo(q('.stats__line'), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: EASE_INOUT })
        .fromTo(
          q('.stats__tick'),
          { scaleY: 0, autoAlpha: 0 },
          { scaleY: 1, autoAlpha: 1, duration: 0.55, stagger: 0.08, ease: EASE_EXPO },
          '-=0.5',
        )
        .fromTo(
          q('.stats__item'),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.08, ease: EASE_EXPO },
          '-=0.45',
        );

      return undefined;
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className="stats section theme-ivory" aria-label="Track Record Figures">
      <div className="container stats__container">
        <div className="stats__line" aria-hidden="true" />

        <div className="stats__grid">
          {STATS.map((stat) => (
            <div key={stat.label} className="stats__col">
              <div className="stats__tick" aria-hidden="true" />
              <div className="stats__item">
                <span className="stats__value text-gold-grad">
                  <Counter to={stat.value} suffix={stat.suffix} duration={1.8} />
                </span>
                <span className="stats__label t-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
