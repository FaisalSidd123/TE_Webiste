import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { EASE_EXPO, START_ENTER, prefersReducedMotion } from '../lib/motion';
import { SERVICES } from '../data/services';
import SectionHeading from '../components/ui/SectionHeading';
import Icon from '../components/ui/Icon';
import './Services.css';

// Core 5 advisory pillars highlighted in the horizontal architectural gallery ("01 / 05")
const FEATURED_SERVICES = SERVICES.slice(0, 5);

export default function Services() {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeNum, setActiveNum] = useState('01');

  useGSAP(
    () => {
      const root = rootRef.current;
      const track = trackRef.current;
      const progressBar = progressBarRef.current;
      if (!root || !track) return undefined;

      const cards = root.querySelectorAll('.srv-card');

      if (prefersReducedMotion()) {
        gsap.fromTo(
          cards,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.08,
            scrollTrigger: { trigger: root, start: START_ENTER, once: true },
          },
        );
        return undefined;
      }

      const mm = gsap.matchMedia();

      // Desktop (>= 768px): pinned horizontal scroll
      mm.add('(min-width: 768px)', () => {
        const getScrollDist = () => Math.max(1, track.scrollWidth - window.innerWidth + 80);

        const tween = gsap.to(track, {
          x: () => -getScrollDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => `+=${getScrollDist()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBar) {
                progressBar.style.transform = `scaleX(${self.progress})`;
              }
              const idx = Math.min(
                FEATURED_SERVICES.length - 1,
                Math.floor(self.progress * FEATURED_SERVICES.length),
              );
              setActiveNum(String(idx + 1).padStart(2, '0'));
            },
          },
        });

        // Each card scales 0.9 -> 1 and colorizes as it enters center viewport
        cards.forEach((card) => {
          const img = card.querySelector('.srv-card__img');
          gsap.fromTo(
            card,
            { scale: 0.9 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: 'left 92%',
                end: 'center center',
                scrub: true,
              },
            },
          );

          if (img) {
            gsap.fromTo(
              img,
              { filter: 'grayscale(100%)' },
              {
                filter: 'grayscale(0%)',
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: tween,
                  start: 'left 85%',
                  end: 'center center',
                  scrub: true,
                },
              },
            );
          }
        });
      });

      // Mobile (< 768px): clean vertical stagger reveal, no pinning
      mm.add('(max-width: 767px)', () => {
        const mobCards = root.querySelectorAll('.srv-card--mobile');
        mobCards.forEach((card) => {
          gsap.fromTo(
            card,
            { autoAlpha: 0, y: 32 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              ease: EASE_EXPO,
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                once: true,
              },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section id="services" ref={rootRef} className="services theme-ink" aria-labelledby="services-title">
      {/* Desktop: Pinned split with fixed left panel + horizontal cards track */}
      <div className="services__desktop">
        <div className="services__sidebar">
          <SectionHeading index="02" label="Services" titleId="services-title" className="services__heading">
            Everything your property journey <em>needs</em>.
          </SectionHeading>

          <p className="services__lead t-lead">
            Comprehensive property advisory, legal due diligence, and portfolio stewardship under one roof.
          </p>

          <div className="services__progress">
            <div className="services__counter t-label">
              <span>{activeNum}</span>
              <span className="services__counter-sep"> / </span>
              <span>05</span>
            </div>
            <div className="services__track-line">
              <div ref={progressBarRef} className="services__track-fill" />
            </div>
          </div>
        </div>

        <div className="services__viewport">
          <div ref={trackRef} className="services__track">
            {FEATURED_SERVICES.map((srv) => (
              <article key={srv.id} className="srv-card">
                <div className="srv-card__media">
                  <img
                    src={srv.image.src}
                    srcSet={srv.image.srcSet}
                    sizes="420px"
                    alt={srv.image.alt}
                    className="srv-card__img"
                    loading="lazy"
                  />
                </div>
                <div className="srv-card__body">
                  <div className="srv-card__head">
                    <span className="srv-card__num t-label">{srv.num}</span>
                    <h3 className="srv-card__title t-h3">{srv.title}</h3>
                  </div>
                  <p className="srv-card__desc t-caption">{srv.description}</p>
                  <a href="#contact" className="srv-card__action t-label" data-cursor="link">
                    <span>Inquire</span>
                    <Icon name="arrowRight" size={16} strokeWidth={1.25} className="srv-card__arrow" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: Clean vertical card stack (< 768px) */}
      <div className="services__mobile container section">
        <SectionHeading index="02" label="Services" titleId="services-title-mobile" className="services__heading">
          Everything your property journey <em>needs</em>.
        </SectionHeading>
        <p className="services__lead t-lead">
          Comprehensive property advisory, legal due diligence, and portfolio stewardship under one roof.
        </p>

        <div className="services__mobile-grid">
          {FEATURED_SERVICES.map((srv) => (
            <article key={srv.id} className="srv-card srv-card--mobile">
              <div className="srv-card__media">
                <img
                  src={srv.image.src}
                  srcSet={srv.image.srcSet}
                  sizes="92vw"
                  alt={srv.image.alt}
                  className="srv-card__img"
                  loading="lazy"
                />
              </div>
              <div className="srv-card__body">
                <span className="srv-card__num t-label">{srv.num}</span>
                <h3 className="srv-card__title t-h3">{srv.title}</h3>
                <p className="srv-card__desc t-caption">{srv.description}</p>
                <a href="#contact" className="srv-card__action t-label">
                  <span>Inquire</span>
                  <Icon name="arrowRight" size={16} strokeWidth={1.25} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
