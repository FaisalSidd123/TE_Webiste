import { useState, useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { EASE_EXPO, START_ENTER, prefersReducedMotion } from '../lib/motion';
import { IMAGES } from '../data/images';
import { scrollToTarget } from '../lib/smoothScroll';
import Icon from '../components/ui/Icon';
import TextLink from '../components/ui/TextLink';
import './Divisions.css';

const RESIDENTIAL_ITEMS = [
  'Luxury Villas & Penthouse Acquisition',
  'Exhaustive Legal & Title Verification',
  'High-End Family Leasing & Rentals',
  'Private Sales & Discreet Representation',
];

const COMMERCIAL_ITEMS = [
  'Prime Commercial Plots & Boulevard Plazas',
  'High-Yield Rental Portfolios & ROI Modeling',
  'Corporate Office Floors & Retail Spaces',
  'Strategic Land Banking & Emerging Corridors',
];

export default function Divisions() {
  const rootRef = useRef(null);
  const [hovered, setHovered] = useState(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return undefined;
      const q = gsap.utils.selector(root);

      if (prefersReducedMotion()) {
        gsap.fromTo(
          q('.division, .division__bullets li'),
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.4,
            scrollTrigger: { trigger: root, start: START_ENTER, once: true },
          },
        );
        return undefined;
      }

      const mm = gsap.matchMedia();

      // Desktop: two halves start split apart and slide smoothly together
      mm.add('(min-width: 768px)', () => {
        gsap.fromTo(
          q('.division--left'),
          { xPercent: -100 },
          {
            xPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top 95%',
              end: 'top 25%',
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          q('.division--right'),
          { xPercent: 100 },
          {
            xPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top 95%',
              end: 'top 25%',
              scrub: true,
            },
          },
        );
      });

      // Checklist items stagger in with check icons drawing
      q('.division').forEach((div) => {
        const items = div.querySelectorAll('.division__bullets li');
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: EASE_EXPO,
            scrollTrigger: {
              trigger: div,
              start: 'top 65%',
              once: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const navTo = (id) => (e) => {
    e.preventDefault();
    scrollToTarget(`#${id}`, { offset: 0 });
  };

  return (
    <section id="divisions" ref={rootRef} className="divisions" aria-labelledby="divisions-heading">
      <h2 id="divisions-heading" className="sr-only">
        Residential and Commercial Real Estate Practice Areas
      </h2>

      <div className="divisions__grid">
        {/* Left Half: Residential */}
        <article
          className={`division division--left ${hovered === 'res' ? 'is-expanded' : ''} ${
            hovered === 'com' ? 'is-shrunk' : ''
          }`}
          onMouseEnter={() => setHovered('res')}
          onMouseLeave={() => setHovered(null)}
        >
          <img
            src={IMAGES.villaPool.src}
            srcSet={IMAGES.villaPool.srcSet}
            sizes="(max-width: 767px) 100vw, 55vw"
            alt={IMAGES.villaPool.alt}
            className="division__img"
            loading="lazy"
          />
          <div className="division__shade" aria-hidden="true" />

          <div className="division__panel">
            <div className="division__label-row">
              <Icon name="home" size={20} strokeWidth={1.25} className="division__icon" />
              <span className="t-label">Division 01 · Residential</span>
            </div>

            <h3 className="division__title t-h2">
              Residences &amp; <em>Estates</em>.
            </h3>

            <p className="division__desc t-body">
              Guiding families through Karachi’s finest residential enclaves with thorough title vetting and private representation.
            </p>

            <ul className="division__bullets">
              {RESIDENTIAL_ITEMS.map((item) => (
                <li key={item}>
                  <Icon name="check" size={16} strokeWidth={1.25} className="division__check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <TextLink href="#properties" onClick={navTo('properties')}>
              Explore Residential
            </TextLink>
          </div>
        </article>

        {/* Right Half: Commercial */}
        <article
          className={`division division--right ${hovered === 'com' ? 'is-expanded' : ''} ${
            hovered === 'res' ? 'is-shrunk' : ''
          }`}
          onMouseEnter={() => setHovered('com')}
          onMouseLeave={() => setHovered(null)}
        >
          <img
            src={IMAGES.commercialTower.src}
            srcSet={IMAGES.commercialTower.srcSet}
            sizes="(max-width: 767px) 100vw, 55vw"
            alt={IMAGES.commercialTower.alt}
            className="division__img"
            loading="lazy"
          />
          <div className="division__shade" aria-hidden="true" />

          <div className="division__panel">
            <div className="division__label-row">
              <Icon name="building" size={20} strokeWidth={1.25} className="division__icon" />
              <span className="t-label">Division 02 · Commercial</span>
            </div>

            <h3 className="division__title t-h2">
              Commercial &amp; <em>Yield</em>.
            </h3>

            <p className="division__desc t-body">
              Strategic commercial plots, corporate floors, and disciplined yield structuring across key economic arteries.
            </p>

            <ul className="division__bullets">
              {COMMERCIAL_ITEMS.map((item) => (
                <li key={item}>
                  <Icon name="check" size={16} strokeWidth={1.25} className="division__check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <TextLink href="#contact" onClick={navTo('contact')}>
              Request Commercial Brief
            </TextLink>
          </div>
        </article>
      </div>
    </section>
  );
}
