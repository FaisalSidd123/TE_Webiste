import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/gsap';
import { EASE_EXPO, EASE_INOUT, START_ENTER, fontsReady, prefersReducedMotion } from '../lib/motion';
import StarLattice from '../components/brand/StarLattice';
import SectionHeading from '../components/ui/SectionHeading';
import Icon from '../components/ui/Icon';
import './About.css';

const PILLARS = [
  {
    num: '01',
    icon: 'handshake',
    title: 'Honest Counsel',
    desc: 'Objective market realities, clear yield forecasts, and advice to walk away if an investment is not sound.',
  },
  {
    num: '02',
    icon: 'document',
    title: 'Clear Documentation',
    desc: 'Exhaustive legal vetting across all Karachi civic authorities before you commit a single rupee.',
  },
  {
    num: '03',
    icon: 'chart',
    title: 'Strategic Advisory',
    desc: 'Data-driven valuation, high-growth corridor analysis, and disciplined asset security for lasting wealth.',
  },
];

export default function About() {
  const rootRef = useRef(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const root = rootRef.current;
      if (!root) return undefined;
      const q = gsap.utils.selector(root);

      if (prefersReducedMotion()) {
        gsap.fromTo(
          q('.about__urdu-wrap, .about__scrub-text, .about__pillar, .about__ribbon'),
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

      // Calligraphy right-to-left architectural mask reveal (Arabic reading direction)
      gsap.fromTo(
        q('.about__urdu'),
        { clipPath: 'inset(0 0 0 100%)', opacity: 0.2 },
        {
          clipPath: 'inset(0 0 0 0%)',
          opacity: 1,
          duration: 1.2,
          ease: EASE_INOUT,
          scrollTrigger: {
            trigger: q('.about__urdu-wrap')[0],
            start: 'top 82%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        q('.about__translit, .about__definition'),
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: EASE_EXPO,
          scrollTrigger: {
            trigger: q('.about__urdu-wrap')[0],
            start: 'top 80%',
            once: true,
          },
        },
      );

      // Word-by-word scroll-scrubbed highlight across the 3 paragraphs
      let splits = [];
      let cancelled = false;

      fontsReady().then(
        contextSafe(() => {
          if (cancelled) return;
          const paragraphs = q('.about__scrub-text');
          paragraphs.forEach((p) => {
            const split = SplitText.create(p, { types: 'words', type: 'words' });
            splits.push(split);

            gsap.fromTo(
              split.words,
              { opacity: 0.15 },
              {
                opacity: 1,
                stagger: 0.06,
                ease: 'none',
                scrollTrigger: {
                  trigger: p,
                  start: 'top 80%',
                  end: 'bottom 45%',
                  scrub: true,
                },
              },
            );
          });
        }),
      );

      // Pillars stagger up on enter
      gsap.fromTo(
        q('.about__pillar'),
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: EASE_EXPO,
          scrollTrigger: {
            trigger: q('.about__pillars')[0],
            start: 'top 85%',
            once: true,
          },
        },
      );

      // Fiduciary Commitment ribbon reveal
      gsap.fromTo(
        q('.about__ribbon'),
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: EASE_EXPO,
          scrollTrigger: {
            trigger: q('.about__ribbon')[0],
            start: 'top 90%',
            once: true,
          },
        },
      );

      return () => {
        cancelled = true;
        splits.forEach((s) => s.revert());
      };
    },
    { scope: rootRef },
  );

  return (
    <section id="about" ref={rootRef} className="about section theme-ivory" aria-labelledby="about-title">
      <StarLattice opacity={0.04} />

      <div className="container about__container">
        <div className="about__layout">
          {/* Left 5 columns: Large Gold Urdu Calligraphy + Label + Tagline */}
          <div className="about__left">
            <div className="about__urdu-wrap">
              <span className="about__urdu font-urdu" lang="ur">
                تقویٰ
              </span>
              <span className="about__translit t-label">TAQWA</span>
              <p className="about__definition">
                Mindfulness. Integrity. Accountability in every action.
              </p>
            </div>
          </div>

          {/* Right 7 columns: 01 / About + H2 + 3 scrubbed paragraphs */}
          <div className="about__right">
            <SectionHeading index="01" label="About" titleId="about-title" className="about__heading">
              The principle behind <em>every decision</em>.
            </SectionHeading>

            <div className="about__paragraphs">
              <p className="about__scrub-text t-lead">
                Taqwa is the quiet discipline of doing the right thing even when no one is checking. It is the reason we
                started this company and the standard we hold ourselves to every single day.
              </p>
              <p className="about__scrub-text t-lead">
                In a market where buyers often discover hidden issues after the deal, we do the opposite: we tell you
                everything first. Every file is verified, every price explained, and every promise written down.
              </p>
              <p className="about__scrub-text t-lead">
                Whether you are buying your first home, securing a high-yield commercial asset, or managing an overseas
                portfolio, you deserve an advisor who is genuinely on your side. That is what Results You Deserve
                means to us.
              </p>
            </div>
          </div>
        </div>

        {/* Borderless 3-column pillars row with thin vertical gold dividers */}
        <div className="about__pillars">
          {PILLARS.map((pillar) => (
            <div key={pillar.num} className="about__pillar">
              <div className="about__pillar-top">
                <span className="about__pillar-num">{pillar.num}</span>
                <Icon name={pillar.icon} size={22} strokeWidth={1.25} className="about__pillar-icon" />
              </div>
              <h3 className="about__pillar-title t-label">{pillar.title}</h3>
              <p className="about__pillar-desc t-body">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Slim Full-Width Fiduciary Commitment Ribbon */}
        <div className="about__ribbon">
          <div className="about__ribbon-lead">
            <Icon name="shield" size={20} strokeWidth={1.25} className="about__ribbon-icon" />
            <span className="t-label about__ribbon-title">Fiduciary Commitment</span>
            <p className="about__ribbon-copy t-caption">
              Uncompromising title integrity with zero hidden commissions or conflicted representation.
            </p>
          </div>
          <div className="about__ribbon-badges">
            <span className="about__badge t-label">DHA &amp; Clifton Verified</span>
            <span className="about__badge t-label">Clear Sub-Registrar Records</span>
          </div>
        </div>
      </div>
    </section>
  );
}
