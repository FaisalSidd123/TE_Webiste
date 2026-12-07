import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { SITE_CONFIG } from '../config/site';
import { IMAGES } from '../data/images';
import { useIntro } from '../hooks/useIntro';
import MagneticButton from '../components/motion/MagneticButton';
import TextLink from '../components/ui/TextLink';
import './Hero.css';

export default function Hero() {
  const { revealed } = useIntro();
  const rootRef = useRef(null);
  const shellRef = useRef(null);
  const mediaRef = useRef(null);
  const photoRef = useRef(null);
  const gradientRef = useRef(null);
  const copyRef = useRef(null);
  const scrollHintRef = useRef(null);

  // Subtle initial reveal after Preloader completes
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(root, { autoAlpha: revealed ? 1 : 0 });
        return;
      }

      if (!revealed) {
        gsap.set([copyRef.current, scrollHintRef.current], { autoAlpha: 0, y: 20 });
        return;
      }

      gsap.to([copyRef.current, scrollHintRef.current], {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: 'y',
      });
    }, rootRef);

    return () => ctx.revert();
  }, [revealed]);

  // Core pinned Hero scroll choreography inside useLayoutEffect + gsap.context()
  useLayoutEffect(() => {
    const root = rootRef.current;
    const shell = shellRef.current;
    const media = mediaRef.current;
    const photo = photoRef.current;
    const gradient = gradientRef.current;
    const copy = copyRef.current;
    const scrollHint = scrollHintRef.current;

    if (!root || !shell || !media || !photo || !gradient || !copy) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (reduce) {
        // Static accessible layout when prefers-reduced-motion is enabled
        gsap.set(shell, { clipPath: 'inset(0px 0px 0px 0px round 0px)' });
        gsap.set(media, { clipPath: 'inset(0% 0% 0% 0% round 0px)' });
        gsap.set(photo, { scale: 1, yPercent: 0 });
        gsap.set(gradient, { opacity: 1 });
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop (>= 768px): pinned hero (~120vh), synchronized shell/card/parallax scrub
      mm.add('(min-width: 768px)', () => {
        gsap.set(shell, { clipPath: 'inset(16px 16px 16px 16px round 24px)' });
        gsap.set(media, { clipPath: 'inset(14% 4% 12% 52% round 20px)' });
        gsap.set(photo, { scale: 1.15, yPercent: -8 });
        gsap.set(gradient, { opacity: 0 });
        gsap.set(copy, { y: 0, opacity: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 1.2)}`,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Container outer 16px margin & 24px corners shrink together cleanly to 0 (all 4 corners always equal)
        tl.to(
          shell,
          {
            clipPath: 'inset(0px 0px 0px 0px round 0px)',
            duration: 1,
            ease: 'none',
          },
          0,
        )
          // Right-half rounded card expands seamlessly to fill the entire container
          .to(
            media,
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
              duration: 1,
              ease: 'none',
            },
            0,
          )
          // Photo inside mask has gentle parallax (-8% -> +8%) & slight zoom-out (1.15 -> 1.0)
          .to(
            photo,
            {
              yPercent: 8,
              scale: 1,
              duration: 1,
              ease: 'none',
            },
            0,
          )
          // Bottom-left gradient overlay fades in as photo expands under heading
          .to(
            gradient,
            {
              opacity: 1,
              duration: 0.75,
              ease: 'none',
            },
            0.2,
          )
          // Heading block rises subtly & shifts slightly while remaining legible
          .to(
            copy,
            {
              y: -60,
              opacity: 0.85,
              duration: 1,
              ease: 'none',
            },
            0,
          );

        if (scrollHint) {
          tl.to(scrollHint, { opacity: 0, duration: 0.35, ease: 'none' }, 0);
        }
      });

      // Mobile (< 768px): no pinning; heading above full-width rounded image with light parallax
      mm.add('(max-width: 767px)', () => {
        gsap.set(shell, { clearProps: 'clipPath' });
        gsap.set(media, { clearProps: 'clipPath' });
        gsap.set(copy, { clearProps: 'y,opacity' });
        gsap.set(gradient, { opacity: 0.25 });

        gsap.fromTo(
          photo,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: media,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      return () => mm.revert();
    }, rootRef);

    // Ensure downstream sections re-measure cleanly after hero pin is created
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={rootRef} className="hero" aria-labelledby="hero-title">
      <div ref={shellRef} className="hero__shell">
        {/* Expanding Image Card Layer */}
        <div ref={mediaRef} className="hero__media" aria-hidden="true">
          <div className="hero__photo-wrap">
            <img
              ref={photoRef}
              src={IMAGES.homeDusk.src}
              srcSet={IMAGES.homeDusk.srcSet}
              sizes="(max-width: 767px) 92vw, 100vw"
              alt={IMAGES.homeDusk.alt}
              className="hero__photo"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div ref={gradientRef} className="hero__gradient" />
        </div>

        {/* Foreground Content Layer */}
        <div className="hero__inner">
          <div className="hero__top">
            <p className="hero__eyebrow t-label">{SITE_CONFIG.brand.descriptor}</p>
          </div>

          <div className="hero__bottom">
            <div ref={copyRef} className="hero__lower-left">
              <h1 id="hero-title" className="hero__title">
                Property advice <em className="t-accent text-gold">you can trust</em>.
              </h1>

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

            <a ref={scrollHintRef} href="#about" className="hero__scroll" aria-label="Scroll to explore">
              <span className="t-label hero__scroll-text">Scroll</span>
              <span className="hero__scroll-track" aria-hidden="true">
                <span className="hero__scroll-dot" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
