import { useState, useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { EASE_EXPO, START_ENTER, prefersReducedMotion } from '../lib/motion';
import { FAQS } from '../data/faqs';
import { SITE_CONFIG } from '../config/site';
import SectionHeading from '../components/ui/SectionHeading';
import AccordionItem from '../components/ui/Accordion';
import Icon from '../components/ui/Icon';
import './FAQ.css';

export default function FAQ() {
  const rootRef = useRef(null);
  const [openId, setOpenId] = useState('faq-1');

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return undefined;
      const items = root.querySelectorAll('.accordion-item');

      if (prefersReducedMotion()) {
        gsap.fromTo(
          items,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.4, scrollTrigger: { trigger: root, start: START_ENTER, once: true } },
        );
        return undefined;
      }

      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.06,
          ease: EASE_EXPO,
          scrollTrigger: {
            trigger: root.querySelector('.faq__right'),
            start: START_ENTER,
            once: true,
          },
        },
      );

      return undefined;
    },
    { scope: rootRef },
  );

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" ref={rootRef} className="faq section theme-sand" aria-labelledby="faq-title">
      <div className="container">
        <div className="faq__layout">
          {/* Left Sticky Column */}
          <div className="faq__left">
            <div className="faq__sticky">
              <SectionHeading index="09" label="Inquiries" titleId="faq-title">
                Questions, <em>answered</em>.
              </SectionHeading>

              <p className="faq__sub t-lead">
                Complete clarity before any commitment. Reach our senior partners directly for personalized guidance.
              </p>

              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="faq__wa-card editorial-card"
              >
                <div className="faq__wa-head">
                  <Icon name="whatsapp" size={22} strokeWidth={1.25} className="faq__wa-icon" />
                  <span className="t-label">Direct Line</span>
                </div>
                <span className="faq__wa-title t-h3">Chat with a Senior Advisor</span>
                <span className="faq__wa-cta t-label">
                  Start conversation <Icon name="arrowRight" size={14} strokeWidth={1.5} />
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Single-open Accordion */}
          <div className="faq__right">
            <div className="faq__list" role="region" aria-label="Frequently Asked Questions">
              {FAQS.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  id={faq.id}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openId === faq.id}
                  onToggle={() => toggleItem(faq.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
