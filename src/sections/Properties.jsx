import { useLayoutEffect, useRef, useState } from 'react';
import { Flip, ScrollTrigger, gsap, useGSAP } from '../lib/gsap';
import { EASE_EXPO, EASE_INOUT, START_ENTER, prefersReducedMotion } from '../lib/motion';
import { SITE_CONFIG } from '../config/site';
import { PROPERTIES, PROPERTY_TABS } from '../data/properties';
import SectionHeading from '../components/ui/SectionHeading';
import Tabs from '../components/ui/Tabs';
import Drawer from '../components/ui/Drawer';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import './Properties.css';

export default function Properties() {
  const rootRef = useRef(null);
  const gridRef = useRef(null);
  const flipStateRef = useRef(null);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedProperty, setSelectedProperty] = useState(null);

  const filteredProperties = PROPERTIES.filter((p) => {
    if (activeTab === 'all') return true;
    return p.category === activeTab;
  });

  // Initial scroll reveal (clip-path from bottom) & middle-column parallax
  useGSAP(
    () => {
      const root = rootRef.current;
      const grid = gridRef.current;
      if (!root || !grid) return undefined;
      const cards = grid.querySelectorAll('.prop-card');

      if (prefersReducedMotion()) {
        gsap.fromTo(
          cards,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.06,
            scrollTrigger: { trigger: grid, start: START_ENTER, once: true },
          },
        );
        return undefined;
      }

      cards.forEach((card, i) => {
        const media = card.querySelector('.prop-card__media');
        if (media) {
          gsap.fromTo(
            media,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.0,
              delay: (i % 3) * 0.08,
              ease: EASE_INOUT,
              scrollTrigger: {
                trigger: card,
                start: START_ENTER,
                once: true,
              },
            },
          );
        }
      });

      // Intentional middle-column parallax on desktop 3-col grid
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const midCards = grid.querySelectorAll('.prop-card--mid');
        if (midCards.length) {
          gsap.to(midCards, {
            y: -60,
            ease: 'none',
            scrollTrigger: {
              trigger: grid,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  // Smooth GSAP Flip animation on category filter change
  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state || !gridRef.current || prefersReducedMotion()) {
      flipStateRef.current = null;
      return;
    }

    const targets = gridRef.current.querySelectorAll('.prop-card');
    Flip.from(state, {
      targets,
      duration: 0.75,
      ease: EASE_EXPO,
      stagger: 0.05,
      onEnter: (elements) =>
        gsap.fromTo(elements, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6, ease: EASE_EXPO }),
      onLeave: (elements) =>
        gsap.to(elements, { opacity: 0, scale: 0.94, duration: 0.35 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
    flipStateRef.current = null;
  }, [activeTab]);

  const handleTabChange = (newTab) => {
    if (newTab === activeTab) return;
    if (gridRef.current && !prefersReducedMotion()) {
      flipStateRef.current = Flip.getState(gridRef.current.querySelectorAll('.prop-card'));
    }
    setActiveTab(newTab);
  };

  const openWhatsAppEnquiry = (property) => {
    const text = encodeURIComponent(
      `Hello Taqwa Enterprises, I am inquiring regarding the property: "${property.title}" in ${property.location} (Price: ${property.price}). Please provide more details.`,
    );
    window.open(`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const openScheduleVisit = (property) => {
    const text = encodeURIComponent(
      `Hello Taqwa Enterprises, I would like to schedule a private viewing for "${property.title}" in ${property.location}.`,
    );
    window.open(`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="properties" ref={rootRef} className="properties section theme-ivory" aria-labelledby="properties-title">
      <div className="container">
        <div className="properties__header">
          <SectionHeading index="04" label="Properties" titleId="properties-title">
            Handpicked for <em>you</em>.
          </SectionHeading>

          <Tabs tabs={PROPERTY_TABS} activeId={activeTab} onChange={handleTabChange} className="properties__tabs" />
        </div>

        {/* 3-Column Editorial Staggered Grid */}
        <div ref={gridRef} className="prop-grid">
          {filteredProperties.map((prop, index) => {
            const isMiddleCol = index % 3 === 1;
            return (
              <article
                key={prop.id}
                data-flip-id={prop.id}
                className={`prop-card editorial-card ${isMiddleCol ? 'prop-card--mid' : ''}`}
                data-cursor="view"
                onClick={() => setSelectedProperty(prop)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProperty(prop);
                  }
                }}
              >
                <div className="prop-card__media">
                  <img
                    src={prop.image.src}
                    srcSet={prop.image.srcSet}
                    sizes="(max-width: 767px) 92vw, (max-width: 1024px) 46vw, 30vw"
                    alt={prop.image.alt}
                    className="prop-card__img"
                    loading="lazy"
                  />
                  <span className="prop-card__badge t-label">{prop.tag}</span>

                  <div className="prop-card__bar" aria-hidden="true">
                    <span className="t-label">View details</span>
                    <Icon name="arrowRight" size={16} strokeWidth={1.25} />
                  </div>
                </div>

                <div className="prop-card__body">
                  <div className="prop-card__meta">
                    <span className="prop-card__loc t-caption">
                      <Icon name="pin" size={14} strokeWidth={1.25} className="prop-card__loc-icon" />
                      {prop.location}
                    </span>
                    <span className="prop-card__price">{prop.price}</span>
                  </div>

                  <h3 className="prop-card__title t-h3">{prop.title}</h3>

                  <div className="prop-card__specs t-caption">
                    {prop.beds && (
                      <span className="prop-spec">
                        <Icon name="bed" size={14} strokeWidth={1.25} /> {prop.beds} Beds
                      </span>
                    )}
                    {prop.baths && (
                      <span className="prop-spec">
                        <Icon name="bath" size={14} strokeWidth={1.25} /> {prop.baths} Baths
                      </span>
                    )}
                    <span className="prop-spec">
                      <Icon name="area" size={14} strokeWidth={1.25} /> {prop.area}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="properties__footer">
          <Button
            variant="primary"
            onClick={() => {
              if (activeTab !== 'all') {
                handleTabChange('all');
              } else {
                setSelectedProperty(PROPERTIES[0]);
              }
            }}
          >
            {activeTab !== 'all' ? 'View all properties' : 'Explore featured dossier'}
          </Button>
        </div>
      </div>

      {/* Property Details Side Drawer */}
      <Drawer
        open={Boolean(selectedProperty)}
        onClose={() => setSelectedProperty(null)}
        title={selectedProperty?.title || 'Property Details'}
      >
        {selectedProperty && (
          <div className="drawer-prop">
            <div className="drawer-prop__gallery">
              {selectedProperty.gallery.map((img, i) => (
                <img
                  key={i}
                  src={img.src}
                  alt={`${selectedProperty.title} view ${i + 1}`}
                  className="drawer-prop__gallery-img"
                  loading="lazy"
                />
              ))}
            </div>

            <div className="drawer-prop__info">
              <div className="drawer-prop__price-row">
                <span className="drawer-prop__price">{selectedProperty.price}</span>
                <span className="drawer-prop__tag t-label">{selectedProperty.tag}</span>
              </div>

              <p className="drawer-prop__location">
                <Icon name="pin" size={16} strokeWidth={1.25} /> {selectedProperty.location}
              </p>

              <div className="drawer-prop__specs-grid">
                {selectedProperty.beds && (
                  <div className="drawer-spec-item">
                    <span className="t-label">Bedrooms</span>
                    <span className="drawer-spec-val">{selectedProperty.beds}</span>
                  </div>
                )}
                {selectedProperty.baths && (
                  <div className="drawer-spec-item">
                    <span className="t-label">Bathrooms</span>
                    <span className="drawer-spec-val">{selectedProperty.baths}</span>
                  </div>
                )}
                <div className="drawer-spec-item">
                  <span className="t-label">Area</span>
                  <span className="drawer-spec-val">{selectedProperty.area}</span>
                </div>
              </div>

              <div className="drawer-prop__desc">
                <h4 className="t-label">Overview</h4>
                <p>{selectedProperty.description}</p>
              </div>

              <div className="drawer-prop__features">
                <h4 className="t-label">Key Features</h4>
                <ul>
                  {selectedProperty.features.map((feat) => (
                    <li key={feat}>
                      <Icon name="check" size={16} strokeWidth={1.25} /> {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="drawer-prop__actions">
                <Button variant="gold" onClick={() => openWhatsAppEnquiry(selectedProperty)}>
                  Enquire on WhatsApp
                </Button>
                <Button variant="outline-light" onClick={() => openScheduleVisit(selectedProperty)}>
                  Schedule a Visit
                </Button>
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </section>
  );
}
