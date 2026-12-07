import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { useIntro } from '../hooks/useIntro';
import { SITE_CONFIG } from '../config/site';
import { TRUST_STATS } from '../data/company';
import { IMAGES } from '../data/images';
import MagneticButton from '../components/motion/MagneticButton';
import './Hero.css';

export default function Hero() {
  const { revealed } = useIntro();
  const rootRef = useRef(null);
  const slotRef = useRef(null);
  const backdropRef = useRef(null);
  const introClipRef = useRef(null);
  const photoIntroRef = useRef(null);
  const photoParallaxRef = useRef(null);
  const gradientRef = useRef(null);
  const ringRef = useRef(null);
  const eyebrowRef = useRef(null);
  const linesRef = useRef([]);
  const bodyRef = useRef([]);
  const scrollCueRef = useRef(null);
  const trustRef = useRef(null);
  const leftColRef = useRef(null);

  // Part 2A: Intro Animation (plays once after preloader wipes, total < 1.6s, ease: "power3.out")
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 900px)').matches;

    const ctx = gsap.context(() => {
      const eyebrow = eyebrowRef.current;
      const lines = linesRef.current.filter(Boolean);
      const bodyEls = bodyRef.current.filter(Boolean);
      const introClip = introClipRef.current;
      const photoIntro = photoIntroRef.current;
      const footerEls = [scrollCueRef.current, trustRef.current].filter(Boolean);

      if (reduce) {
        gsap.set(root, { autoAlpha: revealed ? 1 : 0 });
        if (revealed) {
          gsap.fromTo(root, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: 'power3.out' });
        }
        return;
      }

      const getStartReveal = () => {
        if (!isDesktop || !slotRef.current) return 'inset(100% 0% 0% 0% round 24px)';
        const heroRect = root.getBoundingClientRect();
        const slotRect = slotRef.current.getBoundingClientRect();
        const top = Math.max(0, Math.round(slotRect.bottom - heroRect.top));
        return `inset(${top}px 0px 0px 0px round 24px)`;
      };

      if (!revealed) {
        gsap.set(eyebrow, { autoAlpha: 0, y: 12 });
        gsap.set(lines, { yPercent: 100 });
        gsap.set([...bodyEls, ...footerEls], { autoAlpha: 0, y: 20 });
        if (introClip) gsap.set(introClip, { clipPath: getStartReveal() });
        if (photoIntro) gsap.set(photoIntro, { scale: 1.15 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(eyebrow, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0)
        .fromTo(
          lines,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.95, stagger: 0.12 },
          0.12,
        )
        .fromTo(
          [...bodyEls, ...footerEls],
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.08 },
          0.35,
        );

      if (introClip) {
        tl.fromTo(
          introClip,
          { clipPath: getStartReveal() },
          { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 1.2 },
          0.1,
        );
      }
      if (photoIntro) {
        tl.fromTo(photoIntro, { scale: 1.15 }, { scale: 1, duration: 1.35 }, 0.1);
      }
    }, rootRef);

    return () => ctx.revert();
  }, [revealed]);

  // Part 2B: Scroll Animation (useLayoutEffect + gsap.context + revert)
  useLayoutEffect(() => {
    const root = rootRef.current;
    const slot = slotRef.current;
    const backdrop = backdropRef.current;
    const photoParallax = photoParallaxRef.current;
    const gradient = gradientRef.current;
    const ring = ringRef.current;
    const scrollCue = scrollCueRef.current;
    const trust = trustRef.current;
    const leftCol = leftColRef.current;

    if (!root || !backdrop || !photoParallax || !gradient) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (reduce) {
        // Final static full-bleed accessible layout
        gsap.set(backdrop, { clipPath: 'inset(0px 0px 0px 0px round 0px)' });
        gsap.set(photoParallax, { scale: 1, yPercent: 0 });
        gsap.set(gradient, { opacity: 1 });
        if (leftCol) leftCol.classList.add('is-over-photo');
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop (>= 900px): Pinned Hero (100% scroll), grid card -> full-bleed backdrop
      mm.add('(min-width: 900px)', () => {
        const getSlotInset = () => {
          if (!slot) return 'inset(14% 5% 12% 52% round 24px)';
          const heroRect = root.getBoundingClientRect();
          const slotRect = slot.getBoundingClientRect();
          const top = Math.max(0, Math.round(slotRect.top - heroRect.top));
          const right = Math.max(0, Math.round(heroRect.right - slotRect.right));
          const bottom = Math.max(0, Math.round(heroRect.bottom - slotRect.bottom));
          const left = Math.max(0, Math.round(slotRect.left - heroRect.left));
          return `inset(${top}px ${right}px ${bottom}px ${left}px round 24px)`;
        };

        gsap.set(backdrop, { clipPath: getSlotInset() });
        gsap.set(photoParallax, { scale: 1.12, yPercent: -6 });
        gsap.set(gradient, { opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => `+=${window.innerHeight}`,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (leftCol) leftCol.classList.toggle('is-over-photo', self.progress > 0.35);
            },
          },
        });

        tl.fromTo(
          backdrop,
          { clipPath: getSlotInset },
          { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 1, ease: 'none' },
          0,
        )
          .fromTo(
            photoParallax,
            { scale: 1.12, yPercent: -6 },
            { scale: 1, yPercent: 6, duration: 1, ease: 'none' },
            0,
          )
          .fromTo(gradient, { opacity: 0 }, { opacity: 1, duration: 0.75, ease: 'none' }, 0.25);

        if (ring) {
          tl.to(ring, { opacity: 0, scale: 1.1, duration: 0.35, ease: 'none' }, 0);
        }

        // Scroll cue fades out in the first 15% of the scroll
        if (scrollCue) {
          tl.to(scrollCue, { opacity: 0, y: 8, duration: 0.15, ease: 'none' }, 0);
        }

        if (trust) {
          tl.to(trust, { opacity: 0, duration: 0.25, ease: 'none' }, 0.05);
        }
      });

      // Mobile (< 900px): No pinning; light parallax on image only
      mm.add('(max-width: 899px)', () => {
        gsap.set(backdrop, { clearProps: 'clipPath' });
        gsap.set(gradient, { opacity: 0.3 });

        gsap.fromTo(
          photoParallax,
          { scale: 1.08, yPercent: -5 },
          {
            scale: 1.02,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: backdrop,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      return () => mm.revert();
    }, rootRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={rootRef} className="hero" aria-labelledby="hero-title">
      <div className="hero__container container">
        {/* Desktop Top-to-Center Asymmetric Grid + Mobile Single Column */}
        <div className="hero__grid">
          <div ref={leftColRef} className="hero__left">
            <p ref={eyebrowRef} className="hero__eyebrow t-label">
              {SITE_CONFIG.brand.descriptor}
            </p>

            <h1 id="hero-title" className="hero__title">
              <span className="hero__line-mask">
                <span ref={(el) => (linesRef.current[0] = el)} className="hero__line">
                  Property advice
                </span>
              </span>
              <span className="hero__line-mask">
                <span ref={(el) => (linesRef.current[1] = el)} className="hero__line hero__line--nowrap">
                  you can <em className="hero__trust">trust</em>.
                </span>
              </span>
            </h1>

            <p ref={(el) => (bodyRef.current[0] = el)} className="hero__subtitle">
              Taqwa Enterprises guides families, investors, and overseas Pakistanis through buying, selling, leasing,
              and strategic acquisitions in Karachi with honest counsel and verified paperwork.
            </p>

            <div ref={(el) => (bodyRef.current[1] = el)} className="hero__cta-wrap">
              <MagneticButton href="#contact" variant="gold">
                Book a Consultation
              </MagneticButton>
            </div>
          </div>

          {/* Right Column Reference Card Slot (desktop >= 900px) */}
          <div ref={slotRef} className="hero__slot" aria-hidden="true">
            <span ref={ringRef} className="hero__ring" />
          </div>
        </div>

        {/* Full-size Photo Layer: clips to .hero__slot on desktop rest, expands full-bleed on scroll; flows in-column on mobile */}
        <div ref={backdropRef} className="hero__backdrop" aria-hidden="true">
          <div ref={introClipRef} className="hero__intro-clip">
            <div ref={photoIntroRef} className="hero__photo-intro">
              <img
                ref={photoParallaxRef}
                src={IMAGES.homeDusk.src}
                srcSet={IMAGES.homeDusk.srcSet}
                sizes="(max-width: 899px) 92vw, 100vw"
                alt={IMAGES.homeDusk.alt}
                className="hero__photo"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div ref={gradientRef} className="hero__gradient" />
          </div>
        </div>

        {/* Hero Bottom Row aligned to same grid */}
        <div className="hero__bottom">
          <a ref={scrollCueRef} href="#about" className="hero__scroll" aria-label="Scroll down">
            <span className="hero__scroll-line" aria-hidden="true">
              <span className="hero__scroll-pulse" />
            </span>
            <span className="hero__scroll-label t-label">Scroll</span>
          </a>

          <ul ref={trustRef} className="hero__trust-row" aria-label="Advisory highlights">
            {TRUST_STATS.map((stat) => (
              <li key={stat.label}>
                <span className="hero__trust-val">{stat.value}</span> {stat.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
