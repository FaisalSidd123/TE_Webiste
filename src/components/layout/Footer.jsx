import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGSAP } from '../../lib/gsap';
import { scrollToTarget } from '../../lib/smoothScroll';
import { prefersReducedMotion } from '../../lib/motion';
import { SITE_CONFIG } from '../../config/site';
import { NAV_LINKS } from '../../data/navigation';
import { SERVICES } from '../../data/services';
import { AREAS } from '../../data/areas';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import './Footer.css';

export default function Footer() {
  const rootRef = useRef(null);
  const { contact, socials } = SITE_CONFIG;

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return undefined;
      const fillEl = root.querySelector('.footer__wordmark-fill');

      if (!fillEl || prefersReducedMotion()) {
        if (fillEl) gsap.set(fillEl, { clipPath: 'inset(0% 0% 0% 0%)' });
        return undefined;
      }

      gsap.fromTo(
        fillEl,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: root.querySelector('.footer__wordmark-wrap'),
            start: 'top 90%',
            end: 'bottom bottom',
            scrub: true,
          },
        },
      );

      return undefined;
    },
    { scope: rootRef },
  );

  const backToTop = (e) => {
    e.preventDefault();
    scrollToTarget(0, { offset: 0 });
  };

  const navTo = (id) => (e) => {
    e.preventDefault();
    scrollToTarget(`#${id}`, { offset: 0 });
  };

  return (
    <footer ref={rootRef} className="footer sheet theme-ink" aria-labelledby="footer-ready">
      <div className="container footer__container">
        {/* Top Row */}
        <div className="footer__top">
          <h2 id="footer-ready" className="footer__ready t-h2">
            Ready when you <em>are</em>.
          </h2>
          <Button href="#contact" onClick={navTo('contact')} variant="gold">
            Book a Consultation
          </Button>
        </div>

        {/* 4 Columns */}
        <div className="footer__grid">
          <div className="footer__col">
            <h3 className="footer__heading t-label">Navigation</h3>
            <ul className="footer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} onClick={navTo(link.id)} className="footer__link">
                    <span className="footer__roll" aria-hidden="true">
                      <span>{link.label}</span>
                      <span>{link.label}</span>
                    </span>
                    <span className="sr-only">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading t-label">Advisory</h3>
            <ul className="footer__list">
              {SERVICES.slice(0, 5).map((srv) => (
                <li key={srv.id}>
                  <a href="#services" onClick={navTo('services')} className="footer__link">
                    <span className="footer__roll" aria-hidden="true">
                      <span>{srv.title}</span>
                      <span>{srv.title}</span>
                    </span>
                    <span className="sr-only">{srv.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading t-label">Enclaves</h3>
            <ul className="footer__list">
              {AREAS.slice(0, 5).map((area) => (
                <li key={area.id}>
                  <a href="#areas" onClick={navTo('areas')} className="footer__link">
                    <span className="footer__roll" aria-hidden="true">
                      <span>{area.name}</span>
                      <span>{area.name}</span>
                    </span>
                    <span className="sr-only">{area.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading t-label">Connect</h3>
            <address className="footer__address">
              <p>{contact.address}</p>
              <p>
                <a href={contact.phoneHref} className="footer__link-plain">
                  {contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${contact.email}`} className="footer__link-plain">
                  {contact.email}
                </a>
              </p>
            </address>

            <div className="footer__socials" aria-label="Social media">
              {socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__soc-btn"
                  aria-label={soc.name}
                >
                  <Icon name={soc.icon} size={18} strokeWidth={1.25} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Giant TAQWA outline wordmark filling bottom-to-top with scroll */}
        <div className="footer__wordmark-wrap" aria-hidden="true">
          <div className="footer__wordmark-outline">TAQWA</div>
          <div className="footer__wordmark-fill text-gold-grad">TAQWA</div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copy t-caption">© 2026 Taqwa Enterprises. All rights reserved.</p>
          <div className="footer__bottom-links">
            <Link to="/privacy" className="footer__link-plain t-label">
              Privacy
            </Link>
            <a href="#top" onClick={backToTop} className="footer__link-plain t-label footer__top-btn">
              <span>Back to top</span>
              <Icon name="arrowUp" size={14} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
