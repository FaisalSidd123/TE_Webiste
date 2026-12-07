import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { EASE_EXPO, prefersReducedMotion } from '../lib/motion';
import { PROJECTS } from '../data/projects';
import SectionHeading from '../components/ui/SectionHeading';
import BeforeAfter from '../components/ui/BeforeAfter';
import Icon from '../components/ui/Icon';
import './Showcase.css';

export default function Showcase() {
  const rootRef = useRef(null);
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);

  const activeProject = PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0];

  // Animate active project description height smoothly
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const desc = root.querySelector('.showcase__item.is-active .showcase__item-info');
      if (!desc) return;

      if (prefersReducedMotion()) {
        gsap.set(desc, { height: 'auto', opacity: 1 });
        return;
      }

      gsap.fromTo(
        desc,
        { height: 0, opacity: 0 },
        { height: 'auto', opacity: 1, duration: 0.55, ease: EASE_EXPO },
      );
    },
    { scope: rootRef, dependencies: [selectedProjectId] },
  );

  return (
    <section id="projects" ref={rootRef} className="showcase section theme-ink" aria-labelledby="showcase-title">
      <div className="container">
        <div className="showcase__layout">
          {/* Left Column: Heading & Project selector */}
          <div className="showcase__left">
            <SectionHeading index="05" label="Signature Mandates" titleId="showcase-title" className="showcase__heading">
              Curated acquisitions. <em>Landmark properties</em>.
            </SectionHeading>

            <p className="showcase__desc t-lead">
              Explore how our rigorous due diligence and private advisory connect discerning families and investors with
              Karachi’s finest addresses.
            </p>

            <div className="showcase__list" role="tablist" aria-label="Select signature property mandate">
              {PROJECTS.map((proj) => {
                const isSelected = proj.id === selectedProjectId;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`showcase__item ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setSelectedProjectId(proj.id)}
                  >
                    <div className="showcase__item-head">
                      <h3 className="showcase__item-name t-h3">{proj.name}</h3>
                      <span className="showcase__item-year t-label">{proj.year}</span>
                    </div>

                    <div className="showcase__item-meta t-caption">
                      <span>{proj.location}</span>
                      <span>·</span>
                      <span>{proj.area}</span>
                      <span>·</span>
                      <span>{proj.category}</span>
                    </div>

                    {isSelected && <p className="showcase__item-info t-body">{proj.description}</p>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Large 4:3 interactive slider */}
          <div className="showcase__right">
            <BeforeAfter
              key={activeProject.id}
              beforeImage={activeProject.beforeImage}
              afterImage={activeProject.afterImage}
              beforeLabel={activeProject.beforeLabel}
              afterLabel={activeProject.afterLabel}
            />
            <div className="showcase__caption">
              <Icon name="drag" size={16} strokeWidth={1.25} className="showcase__caption-icon" />
              <span className="t-label">Drag slider to compare exterior and interior</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
