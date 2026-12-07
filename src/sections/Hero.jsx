import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/gsap';
import { EASE_EXPO, EASE_INOUT, fontsReady, prefersReducedMotion } from '../lib/motion';
import { useIntro } from '../hooks/useIntro';
import { SITE_CONFIG } from '../config/site';
import { IMAGES } from '../data/images';
import MagneticButton from '../components/motion/MagneticButton';
import TextLink from '../components/ui/TextLink';
import './Hero.css';

export default function Hero() {
  const { revealed } = useIntro();
  const rootRef = useRef(null);

  // Load entrance animation (runs once Preloader wipe starts)
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return undefined;
      const q = gsap.utils.selector(root);

      if (prefersReducedMotion()) {
        gsap.set(q('.hero__card-mask, .hero__photo, .hero__line-inner, .hero__top, .hero__bottom'), {
          clearProps: 'all',
          autoAlpha: 1,
        });
        if (!revealed) {
          gsap.set(root, { autoAlpha: 0 });
        } else {
          gsap.fromTo(root, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
        }
        return undefined;
      }

      if (!revealed) {
        gsap.set(q('.hero__card-mask'), { clipPath: 'inset(50% 50% 50% 50% round 28px)' });
        gsap.set(q('.hero__photo'), { scale: 1.3 });
        gsap.set(q('.hero__line-inner'), { yPercent: 115 });
        gsap.set(q('.hero__top, .hero__lead, .hero__actions, .hero__scroll'), { autoAlpha: 0, y: 24 });
        return undefined;
      }

      const tl = gsap.timeline({ delay: 0.1 });
      tl.fromTo(
        q('.hero__card-mask'),
        { clipPath: 'inset(50% 50% 50% 50% round 28px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.2, ease: EASE_INOUT },
        0,
      )
        .fromTo(q('.hero__photo'), { scale: 1.3 }, { scale: 1, duration: 1.4, ease: EASE_EXPO }, 0)
        .fromTo(
          q('.hero__line-inner'),
          { yPercent: 115 },
          { yPercent: 0, duration: 1.15, stagger: 0.1, ease: EASE_EXPO },
          0.25,
        )
        .fromTo(
          q('.hero__top, .hero__lead, .hero__actions, .hero__scroll'),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: EASE_EXPO },
          0.45,
        );

      return undefined;
    },
    { scope: rootRef, dependencies: [revealed] },
  );

  // Scroll-driven pin + zoom expansion + headline split
  useGSAP(
    (_ctx, contextSafe) => {
      const root = rootRef.current;
      if (!root || prefersReducedMotion()) return undefined;
      const q = gsap.utils.selector(root);

      let splitStatement = null;
      let cancelled = false;
      const mm = gsap.matchMedia();

      fontsReady().then(
        contextSafe(() => {
          if (cancelled) return;
          const statementEl = q('.hero__statement')[0];
          if (statementEl) {
            splitStatement = SplitText.create(statementEl, { type: 'words' });
            gsap.set(splitStatement.words, { autoAlpha: 0, yPercent: 35 });
          }

          // Desktop (>= 768px): 150% scroll pin, card 42vw x 60vh -> 100vw x 100vh
          mm.add('(min-width: 768px)', () => {
            gsap.set(q('.hero__card'), { clipPath: 'inset(20% 29% 20% 29% round 28px)' });
            gsap.set(q('.hero__scrim'), { opacity: 0.25 });

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: root,
                start: 'top top',
                end: () => `+=${window.innerHeight * 1.5}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });

            tl.to(
              q('.hero__card'),
              { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.7, ease: 'none' },
              0,
            )
              .to(q('.hero__photo-scale'), { scale: 1.15, duration: 0.9, ease: 'none' }, 0)
              .to(q('.hero__scrim'), { opacity: 0.65, duration: 0.7, ease: 'none' }, 0)
              .to(q('.hero__row--left'), { x: '-30vw', opacity: 0, duration: 0.55, ease: 'none' }, 0)
              .to(q('.hero__row--right'), { x: '30vw', opacity: 0, duration: 0.55, ease: 'none' }, 0)
              .to(q('.hero__top, .hero__bottom'), { autoAlpha: 0, y: 16, duration: 0.35, ease: 'none' }, 0);

            if (splitStatement?.words?.length) {
              tl.to(
                splitStatement.words,
                {
                  autoAlpha: 1,
                  yPercent: 0,
                  stagger: 0.08,
                  duration: 0.35,
                  ease: EASE_EXPO,
                },
                0.62,
              );
            }
          });

          // Mobile (< 768px): shorter 80% pin, 85vw card -> full
          mm.add('(max-width: 767px)', () => {
            gsap.set(q('.hero__card'), { clipPath: 'inset(24% 7.5% 24% 7.5% round 24px)' });
            gsap.set(q('.hero__scrim'), { opacity: 0.3 });

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: root,
                start: 'top top',
                end: () => `+=${window.innerHeight * 0.8}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });

            tl.to(
              q('.hero__card'),
              { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.7, ease: 'none' },
              0,
            )
              .to(q('.hero__photo-scale'), { scale: 1.12, duration: 0.9, ease: 'none' }, 0)
              .to(q('.hero__scrim'), { opacity: 0.65, duration: 0.7, ease: 'none' }, 0)
              .to(q('.hero__row--left'), { x: '-20vw', opacity: 0, duration: 0.5, ease: 'none' }, 0)
              .to(q('.hero__row--right'), { x: '20vw', opacity: 0, duration: 0.5, ease: 'none' }, 0)
              .to(q('.hero__top, .hero__bottom'), { autoAlpha: 0, y: 12, duration: 0.35, ease: 'none' }, 0);

            if (splitStatement?.words?.length) {
              tl.to(
                splitStatement.words,
                {
                  autoAlpha: 1,
                  yPercent: 0,
                  stagger: 0.08,
                  duration: 0.35,
                  ease: EASE_EXPO,
                },
                0.6,
              );
            }
          });
        }),
      );

      return () => {
        cancelled = true;
        mm.revert();
        splitStatement?.revert();
      };
    },
    { scope: rootRef },
  );

  return (
    <section id="top" ref={rootRef} className="hero theme-ink" aria-labelledby="hero-title">
      {/* Centered card that expands via GPU clip-path from 42vw x 60vh to 100vw x 100vh */}
      <div className="hero__card" aria-hidden="true">
        <div className="hero__card-mask">
          <div className="hero__photo-scale">
            <img
              src={IMAGES.homeDusk.src}
              srcSet={IMAGES.homeDusk.srcSet}
              sizes="100vw"
              alt={IMAGES.homeDusk.alt}
              className="hero__photo"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="hero__scrim" />
        </div>
      </div>

      {/* Foreground HUD inside 100svh */}
      <div className="hero__stage container">
        <div className="hero__top">
          <p className="hero__label t-label">{SITE_CONFIG.brand.descriptor}</p>
        </div>

        <h1 id="hero-title" className="hero__title t-hero">
          <span className="hero__row hero__row--left">
            <span className="rt-mask hero__mask--desktop">
              <span className="hero__line-inner">Property advice</span>
            </span>
            <span className="hero__mobile-stack" aria-hidden="true">
              <span className="rt-mask">
                <span className="hero__line-inner">Property</span>
              </span>
              <span className="rt-mask">
                <span className="hero__line-inner">advice</span>
              </span>
            </span>
          </span>
          <span className="hero__row hero__row--right">
            <span className="rt-mask">
              <span className="hero__line-inner">
                you can <em className="t-accent text-gold">trust</em>.
              </span>
            </span>
          </span>
        </h1>

        <div className="hero__bottom">
          <div className="hero__bottom-left">
            <p className="hero__lead t-lead">
              Honest counsel, verified documentation, and private real estate acquisitions across Karachi.
            </p>
            <div className="hero__actions">
              <MagneticButton href="#contact" variant="gold">
                Book a Consultation
              </MagneticButton>
              <TextLink href="#properties">Explore Properties</TextLink>
            </div>
          </div>

          <a href="#about" className="hero__scroll" aria-label="Scroll to explore">
            <span className="t-label hero__scroll-text">Scroll</span>
            <span className="hero__scroll-track" aria-hidden="true">
              <span className="hero__scroll-dot" />
            </span>
          </a>
        </div>
      </div>

      {/* End-of-pin statement centered over the full-screen house */}
      <div className="hero__statement-wrap container" aria-hidden="true">
        <p className="hero__statement t-hero">
          Investments made to <em className="t-accent text-gold">grow</em>.
        </p>
      </div>
    </section>
  );
}
