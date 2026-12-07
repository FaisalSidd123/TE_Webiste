import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { EASE_EXPO, prefersReducedMotion } from '../../lib/motion';
import './Accordion.css';

export default function AccordionItem({ question, answer, isOpen, onToggle, id }) {
  const contentRef = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    if (firstRender.current) {
      firstRender.current = false;
      gsap.set(el, { height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 });
      return;
    }

    if (prefersReducedMotion()) {
      gsap.set(el, { height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 });
      return;
    }

    gsap.killTweensOf(el);
    if (isOpen) {
      gsap.to(el, {
        height: 'auto',
        opacity: 1,
        duration: 0.55,
        ease: EASE_EXPO,
      });
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.inOut',
      });
    }
  }, [isOpen]);

  return (
    <div className={`accordion-item ${isOpen ? 'is-open' : ''}`}>
      <button
        type="button"
        className="accordion-trigger"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${id}`}
        id={`faq-question-${id}`}
      >
        <span className="accordion-question t-h3">{question}</span>
        <span className="accordion-icon" aria-hidden="true">
          <span className="icon-bar icon-bar--h" />
          <span className="icon-bar icon-bar--v" />
        </span>
      </button>

      <div
        id={`faq-answer-${id}`}
        ref={contentRef}
        role="region"
        aria-labelledby={`faq-question-${id}`}
        className="accordion-content"
      >
        <div className="accordion-body t-body">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}
