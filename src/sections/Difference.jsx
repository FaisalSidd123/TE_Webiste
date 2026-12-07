import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { EASE_EXPO, EASE_INOUT, START_ENTER, prefersReducedMotion } from '../lib/motion';
import { DIFFERENCE_ITEMS } from '../data/difference';
import SectionHeading from '../components/ui/SectionHeading';
import Icon from '../components/ui/Icon';
import './Difference.css';

export default function Difference() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return undefined;
      const rows = root.querySelectorAll('.diff-row');

      if (prefersReducedMotion()) {
        gsap.fromTo(
          rows,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.06,
            scrollTrigger: { trigger: root, start: START_ENTER, once: true },
          },
        );
        return undefined;
      }

      rows.forEach((row) => {
        const strike = row.querySelector('.diff-strike');
        const rightCell = row.querySelector('.diff-right__inner');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 86%',
            once: true,
          },
        });

        tl.fromTo(strike, { scaleX: 0 }, { scaleX: 1, duration: 0.75, ease: EASE_INOUT }).fromTo(
          rightCell,
          { autoAlpha: 0, x: 24 },
          { autoAlpha: 1, x: 0, duration: 0.75, ease: EASE_EXPO },
          '-=0.25',
        );
      });

      return undefined;
    },
    { scope: rootRef },
  );

  return (
    <section id="difference" ref={rootRef} className="difference section theme-sand" aria-labelledby="diff-title">
      <div className="container">
        <SectionHeading index="06" label="The Taqwa Difference" titleId="diff-title" className="diff__heading">
          The usual way vs. <em>the Taqwa way</em>.
        </SectionHeading>

        <div className="diff-board">
          <div className="diff-head">
            <span className="diff-head__usual t-label">The Usual Broker Way</span>
            <span className="diff-head__taqwa t-label">The Taqwa Advisory Way</span>
          </div>

          <div className="diff-rows">
            {DIFFERENCE_ITEMS.map((item) => (
              <div key={item.id} className="diff-row">
                <div className="diff-left">
                  <Icon name="x" size={16} strokeWidth={1.25} className="diff-x" />
                  <span className="diff-usual-wrap">
                    <span className="diff-usual t-body">{item.usual}</span>
                    <span className="diff-strike" aria-hidden="true" />
                  </span>
                </div>

                <div className="diff-right">
                  <div className="diff-right__inner">
                    <Icon name="check" size={18} strokeWidth={1.5} className="diff-check" />
                    <span className="diff-taqwa t-body">{item.taqwa}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
