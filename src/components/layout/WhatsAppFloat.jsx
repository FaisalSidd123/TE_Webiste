import { useEffect, useState } from 'react';
import { ScrollTrigger } from '../../lib/gsap';
import { SITE_CONFIG } from '../../config/site';
import Icon from '../ui/Icon';
import './WhatsAppFloat.css';

export default function WhatsAppFloat({ hidden = false }) {
  const [visible, setVisible] = useState(false);

  // Hidden during the entire Hero pin; appears once #about enters the viewport
  useEffect(() => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      const st = ScrollTrigger.create({
        trigger: aboutEl,
        start: 'top 90%',
        onEnter: () => setVisible(true),
        onLeaveBack: () => setVisible(false),
      });
      return () => st.kill();
    }

    const stFallback = ScrollTrigger.create({
      start: 500,
      end: 'max',
      onUpdate: (self) => setVisible(self.scroll() > 500),
    });
    return () => stFallback.kill();
  }, []);

  if (hidden || !visible) return null;

  return (
    <aside className="wa-float" aria-label="WhatsApp advisor">
      <a
        href={SITE_CONFIG.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float__btn"
        aria-label="Chat with an advisor on WhatsApp"
      >
        <span className="wa-float__tooltip t-label">Chat with an advisor</span>
        <div className="wa-float__circle">
          <Icon name="whatsapp" size={24} strokeWidth={1.25} className="wa-float__icon" />
          <span className="wa-float__pulse" aria-hidden="true" />
        </div>
      </a>
    </aside>
  );
}
