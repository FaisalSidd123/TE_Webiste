import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/gsap';
import { EASE_EXPO, START_ENTER, fontsReady, prefersReducedMotion } from '../lib/motion';
import { SITE_CONFIG } from '../config/site';
import { scrollToTarget } from '../lib/smoothScroll';
import TaqwaMark from '../components/brand/TaqwaMark';
import Button from '../components/ui/Button';
import './FinalCTA.css';

export default function FinalCTA() {
  const rootRef = useRef(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const root = rootRef.current;
      if (!root) return undefined;
      const headline = root.querySelector('.final-cta__headline');
      const restEls = root.querySelectorAll('.final-cta__sub, .final-cta__actions');

      if (prefersReducedMotion()) {
        gsap.fromTo(
          [headline, restEls],
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.4, scrollTrigger: { trigger: root, start: START_ENTER, once: true } },
        );
        return undefined;
      }

      let split = null;
      let cancelled = false;

      fontsReady().then(
        contextSafe(() => {
          if (cancelled || !headline) return;
          split = SplitText.create(headline, { type: 'lines', mask: 'lines' });

          const tl = gsap.timeline({
            scrollTrigger: { trigger: root, start: 'top 78%', once: true },
          });

          tl.fromTo(
            split.lines,
            { yPercent: 110 },
            { yPercent: 0, duration: 1.05, stagger: 0.08, ease: EASE_EXPO },
          ).fromTo(
            restEls,
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.1, ease: EASE_EXPO },
            '-=0.55',
          );
        }),
      );

      return () => {
        cancelled = true;
        split?.revert();
      };
    },
    { scope: rootRef },
  );

  const navToContact = (e) => {
    e.preventDefault();
    scrollToTarget('#contact', { offset: 0 });
  };

  return (
    <section id="cta" ref={rootRef} className="final-cta section theme-ink" aria-labelledby="final-cta-title">
      <div className="final-cta__bg-mark" aria-hidden="true">
        <TaqwaMark color="var(--gold-light)" strokeWidth={10} animate animateOn="scroll" drawDuration={2.2} />
      </div>

      <div className="container final-cta__container">
        <p className="t-label final-cta__eyebrow">Private Advisory</p>

        <h2 id="final-cta-title" className="final-cta__headline t-hero">
          Discover what you <em className="t-accent text-gold">deserve</em>.
        </h2>

        <p className="final-cta__sub t-lead">
          Transparent real estate counsel across Karachi — with verified documentation and unwavering integrity.
        </p>

        <div className="final-cta__actions">
          <Button href="#contact" onClick={navToContact} variant="gold">
            Book a Consultation
          </Button>
          <Button
            href={SITE_CONFIG.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline-light"
          >
            Chat on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
