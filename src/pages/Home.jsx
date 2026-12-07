import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToTarget } from '../lib/smoothScroll';
import { useIntro } from '../hooks/useIntro';

import Sheet from '../components/layout/Sheet';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Services from '../sections/Services';
import Divisions from '../sections/Divisions';
import Process from '../sections/Process';
import Properties from '../sections/Properties';
import Showcase from '../sections/Showcase';
import Numbers from '../sections/Numbers';
import Difference from '../sections/Difference';
import Testimonials from '../sections/Testimonials';
import Areas from '../sections/Areas';
import FAQ from '../sections/FAQ';
import FinalCTA from '../sections/FinalCTA';
import Contact from '../sections/Contact';

export default function Home() {
  const { hash } = useLocation();
  const { ready } = useIntro();

  useEffect(() => {
    if (!ready || !hash) return undefined;
    const id = requestAnimationFrame(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) scrollToTarget(target, { offset: 0 });
    });
    return () => cancelAnimationFrame(id);
  }, [hash, ready]);

  return (
    <main id="main">
      {/* 1. Hero -> stacks into About */}
      <Sheet stack flatTop zIndex={1}>
        <Hero />
      </Sheet>

      {/* 2. About (--ivory) -> stacks into Services */}
      <Sheet stack zIndex={2}>
        <About />
      </Sheet>

      {/* 3. Services (--ink) */}
      <Sheet zIndex={3}>
        <Services />
      </Sheet>

      {/* 4. Residential / Commercial Split */}
      <Sheet zIndex={4}>
        <Divisions />
      </Sheet>

      {/* 5. Process (--sand) -> stacks into Properties */}
      <Sheet stack zIndex={5}>
        <Process />
      </Sheet>

      {/* 6. Properties (--ivory) */}
      <Sheet zIndex={6}>
        <Properties />
      </Sheet>

      {/* 7. Showcase (--ink) -> stacks into Stats */}
      <Sheet stack zIndex={7}>
        <Showcase />
      </Sheet>

      {/* 8. Stats (--ivory, single band) */}
      <Sheet zIndex={8}>
        <Numbers />
      </Sheet>

      {/* 9. Comparison (--sand) */}
      <Sheet zIndex={9}>
        <Difference />
      </Sheet>

      {/* 10. Testimonials (dark photo) -> stacks into Locations */}
      <Sheet stack zIndex={10}>
        <Testimonials />
      </Sheet>

      {/* 11. Locations (--ivory) */}
      <Sheet zIndex={11}>
        <Areas />
      </Sheet>

      {/* 12. FAQ (--sand) -> stacks into Final CTA */}
      <Sheet stack zIndex={12}>
        <FAQ />
      </Sheet>

      {/* 13. Final CTA (--ink) */}
      <Sheet zIndex={13}>
        <FinalCTA />
      </Sheet>

      {/* 14. Contact (--ivory) */}
      <Sheet zIndex={14}>
        <Contact />
      </Sheet>
    </main>
  );
}
