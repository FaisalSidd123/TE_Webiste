import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/gsap';
import { EASE_EXPO, EASE_INOUT, fontsReady, prefersReducedMotion } from '../lib/motion';
import { TESTIMONIALS } from '../data/testimonials';
import { IMAGES } from '../data/images';
import Icon from '../components/ui/Icon';
import './Testimonials.css';

const AUTO_ADVANCE_MS = 6000;

export default function Testimonials() {
  const rootRef = useRef(null);
  const quoteRef = useRef(null);
  const metaRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef(0);
  const animatingRef = useRef(false);

  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[currentIndex];

  // Incoming line-mask reveal whenever currentIndex changes
  useGSAP(
    (_ctx, contextSafe) => {
      const quoteEl = quoteRef.current;
      const metaEl = metaRef.current;
      if (!quoteEl) return undefined;

      if (prefersReducedMotion()) {
        gsap.fromTo([quoteEl, metaEl], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 });
        return undefined;
      }

      let split = null;
      let cancelled = false;

      fontsReady().then(
        contextSafe(() => {
          if (cancelled || !quoteEl) return;
          split = SplitText.create(quoteEl, { type: 'lines', mask: 'lines' });

          gsap.set(quoteEl, { autoAlpha: 1 });
          gsap.fromTo(
            split.lines,
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 0.9,
              stagger: 0.08,
              ease: EASE_EXPO,
              onComplete: () => {
                animatingRef.current = false;
              },
            },
          );

          if (metaEl) {
            gsap.fromTo(metaEl, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, delay: 0.2, ease: EASE_EXPO });
          }
        }),
      );

      return () => {
        cancelled = true;
        split?.revert();
      };
    },
    { scope: rootRef, dependencies: [currentIndex] },
  );

  const transitionTo = useCallback(
    (nextIndex) => {
      if (animatingRef.current) return;
      if (prefersReducedMotion() || !quoteRef.current) {
        setCurrentIndex(nextIndex);
        setProgress(0);
        return;
      }

      animatingRef.current = true;
      const split = SplitText.create(quoteRef.current, { type: 'lines', mask: 'lines' });
      const tl = gsap.timeline({
        onComplete: () => {
          split.revert();
          setCurrentIndex(nextIndex);
          setProgress(0);
        },
      });

      tl.to(split.lines, { yPercent: -110, duration: 0.45, stagger: 0.04, ease: EASE_INOUT }, 0);
      if (metaRef.current) tl.to(metaRef.current, { autoAlpha: 0, duration: 0.3 }, 0);
    },
    [],
  );

  const nextSlide = useCallback(() => {
    transitionTo((currentIndex + 1) % total);
  }, [currentIndex, total, transitionTo]);

  const prevSlide = useCallback(() => {
    transitionTo((currentIndex - 1 + total) % total);
  }, [currentIndex, total, transitionTo]);

  useEffect(() => {
    if (isPaused) return undefined;
    const stepMs = 50;
    const increment = (stepMs / AUTO_ADVANCE_MS) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section
      id="testimonials"
      ref={rootRef}
      className="testimonials section theme-ink"
      aria-labelledby="testimonials-label"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const diff = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 48) {
          if (diff > 0) nextSlide();
          else prevSlide();
        }
      }}
    >
      {/* Full-bleed background photograph + dark overlay */}
      <img
        src={IMAGES.livingRoom.src}
        srcSet={IMAGES.livingRoom.srcSet}
        sizes="100vw"
        alt={IMAGES.livingRoom.alt}
        className="testimonials__bg"
        loading="lazy"
      />
      <div className="testimonials__overlay" aria-hidden="true" />

      <div className="container testimonials__container">
        <p id="testimonials-label" className="t-label testimonials__eyebrow">
          07 / Client Perspectives
        </p>

        <div className="testimonials__stage">
          <span className="testimonials__quote-mark" aria-hidden="true">
            “
          </span>

          <button
            type="button"
            className="testimonials__arrow testimonials__arrow--prev"
            onClick={prevSlide}
            aria-label="Previous testimonial"
          >
            <Icon name="arrowLeft" size={20} strokeWidth={1.25} />
          </button>

          <div className="testimonials__center" aria-live="polite">
            <blockquote ref={quoteRef} className="testimonials__quote">
              “{current.quote}”
            </blockquote>

            <div ref={metaRef} className="testimonials__meta">
              <cite className="testimonials__author t-label">{current.author}</cite>
              <span className="testimonials__context t-caption">{current.context}</span>
            </div>
          </div>

          <button
            type="button"
            className="testimonials__arrow testimonials__arrow--next"
            onClick={nextSlide}
            aria-label="Next testimonial"
          >
            <Icon name="arrowRight" size={20} strokeWidth={1.25} />
          </button>
        </div>

        <div className="testimonials__controls">
          <div className="testimonials__bar-track" aria-hidden="true">
            <div className="testimonials__bar-fill" style={{ width: `${progress}%` }} />
          </div>

          <div className="testimonials__dots" role="tablist" aria-label="Select testimonial">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={i === currentIndex}
                aria-label={`Testimonial ${i + 1}`}
                className={`testimonials__dot ${i === currentIndex ? 'is-active' : ''}`}
                onClick={() => transitionTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
