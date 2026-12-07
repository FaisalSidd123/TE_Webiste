import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { START_ENTER, prefersReducedMotion } from '../lib/motion';
import { PROCESS_STEPS } from '../data/process';
import SectionHeading from '../components/ui/SectionHeading';
import './Process.css';

const VERIFICATION_CHECKS = [
  'DHA / KDA / MDA Title Registry Verified',
  'Non-Encumbrance & Mutation Records Cleared',
  'Comparative Market Valuation & Yield Forecast',
  'Fiduciary Escrow & Transparent Contract',
  'Official Authority Transfer & Key Handover',
];

export default function Process() {
  const rootRef = useRef(null);
  const pinRef = useRef(null);
  const lineFillRef = useRef(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  useGSAP(
    () => {
      const root = rootRef.current;
      const pinEl = pinRef.current;
      const lineFill = lineFillRef.current;
      if (!root || !pinEl) return undefined;

      if (prefersReducedMotion()) {
        gsap.fromTo(
          root.querySelectorAll('.process__step-card, .process__dossier'),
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

      // Desktop (>= 768px): pin a full-viewport container cleanly inside theme-sand
      mm.add('(min-width: 768px)', () => {
        const stepsCount = PROCESS_STEPS.length;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinEl,
            start: 'top top',
            end: () => `+=${window.innerHeight * 2.0}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(stepsCount - 1, Math.floor(self.progress * stepsCount));
              setActiveStepIndex(idx);
            },
          },
        });

        if (lineFill) {
          tl.fromTo(lineFill, { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 1 }, 0);
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const activeStep = PROCESS_STEPS[activeStepIndex] || PROCESS_STEPS[0];

  return (
    <section id="process" ref={rootRef} className="process theme-sand" aria-labelledby="process-title">
      <div ref={pinRef} className="process__pin">
        <div className="container">
          <div className="process__layout">
            {/* Left column: Heading + Verified Protocol checklist card */}
            <div className="process__left">
              <SectionHeading index="03" label="Process" titleId="process-title" className="process__heading">
                From initial scope to <em>verified keys</em>.
              </SectionHeading>

              <div className="process__dossier editorial-card">
                <div className="process__dossier-head">
                  <span className="t-label">Verified Protocol</span>
                  <span className="process__step-counter t-label">{activeStep.num} / 05</span>
                </div>

                <div key={activeStep.num} className="process__active-panel">
                  <h3 className="process__active-title t-h3">{activeStep.title}</h3>
                  <p className="process__active-desc t-caption">{activeStep.description}</p>
                </div>

                <ul className="process__checklist" aria-label="Due diligence milestones">
                  {VERIFICATION_CHECKS.map((check, idx) => {
                    const isCompleted = idx <= activeStepIndex;
                    const isCurrent = idx === activeStepIndex;
                    return (
                      <li
                        key={check}
                        className={`process__check ${isCompleted ? 'is-complete' : ''} ${
                          isCurrent ? 'is-current' : ''
                        }`}
                      >
                        <span className="process__check-circle" aria-hidden="true">
                          <svg viewBox="0 0 16 16" className="process__check-svg">
                            <path
                              d="M3.5 8.5L6.5 11.5L12.5 4.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span className="process__check-label">{check}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Right column: 5 compact steps + vertical gold rail */}
            <div className="process__right">
              <div className="process__rail" aria-hidden="true">
                <div className="process__rail-track" />
                <div ref={lineFillRef} className="process__rail-fill" />
              </div>

              <div className="process__steps">
                {PROCESS_STEPS.map((step, idx) => {
                  const isActive = idx === activeStepIndex;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      className={`process__step-card ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveStepIndex(idx)}
                    >
                      <div className="process__step-top">
                        <span className="process__step-num t-label">{step.num}</span>
                        <span className="process__step-short t-caption">{step.short}</span>
                      </div>
                      <h3 className="process__step-title">{step.title}</h3>
                      {isActive && <p className="process__step-desc t-caption">{step.description}</p>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
