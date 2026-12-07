import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { EASE_INOUT, START_ENTER, prefersReducedMotion } from '../lib/motion';
import { AREAS } from '../data/areas';
import { IMAGES } from '../data/images';
import SectionHeading from '../components/ui/SectionHeading';
import './Areas.css';

const MAP_COORDS = {
  dha: { x: 330, y: 440, img: IMAGES.areaDha },
  clifton: { x: 220, y: 390, img: IMAGES.areaClifton },
  pechs: { x: 280, y: 300, img: IMAGES.areaPechs },
  gulshan: { x: 350, y: 240, img: IMAGES.areaGulshan },
  'north-nazimabad': { x: 230, y: 175, img: IMAGES.areaNazimabad },
  scheme33: { x: 395, y: 145, img: IMAGES.areaScheme33 },
  bahria: { x: 455, y: 80, img: IMAGES.areaBahria },
};

export default function Areas() {
  const rootRef = useRef(null);
  const listWrapRef = useRef(null);
  const [activeArea, setActiveArea] = useState('dha');
  const [hoveringList, setHoveringList] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 220, y: 40 });

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return undefined;
      const coastline = root.querySelector('.map-coastline');
      const dots = root.querySelectorAll('.map-dot');

      if (prefersReducedMotion()) {
        gsap.set([coastline, dots], { opacity: 1, strokeDashoffset: 0, scale: 1 });
        return undefined;
      }

      gsap.fromTo(
        coastline,
        { strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: EASE_INOUT,
          scrollTrigger: { trigger: root, start: START_ENTER, once: true },
        },
      );

      gsap.fromTo(
        dots,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: root, start: START_ENTER, once: true },
        },
      );

      return undefined;
    },
    { scope: rootRef },
  );

  // Constrain floating preview strictly inside the list wrapper so it can NEVER cover the heading
  const handleListMouseMove = (e) => {
    const wrap = listWrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const imgW = 240;
    const imgH = 170;
    const rawX = e.clientX - rect.left + 32;
    const rawY = e.clientY - rect.top - imgH / 2;
    const clampedX = Math.max(120, Math.min(rawX, rect.width - imgW - 8));
    const clampedY = Math.max(0, Math.min(rawY, rect.height - imgH));
    setCursorPos({ x: clampedX, y: clampedY });
  };

  const currentImg = MAP_COORDS[activeArea]?.img || IMAGES.areaDha;
  const activeAreaName = AREAS.find((a) => a.id === activeArea)?.name;

  return (
    <section id="areas" ref={rootRef} className="areas section theme-ivory" aria-labelledby="areas-title">
      <div className="container">
        <div className="areas__layout">
          {/* Left Column */}
          <div className="areas__left">
            <div className="areas__header">
              <SectionHeading index="08" label="Locations" titleId="areas-title" className="areas__heading">
                Where we <em>work</em>.
              </SectionHeading>

              <p className="areas__desc t-lead">
                Deep localized knowledge across Karachi’s premier residential enclaves and commercial corridors.
              </p>
            </div>

            {/* Scoped list wrapper so floating preview never leaves the list area */}
            <div
              ref={listWrapRef}
              className="areas__list-wrap"
              onMouseEnter={() => setHoveringList(true)}
              onMouseLeave={() => setHoveringList(false)}
              onMouseMove={handleListMouseMove}
            >
              <ul className="areas__list">
                {AREAS.map((area) => {
                  const isActive = area.id === activeArea;
                  return (
                    <li
                      key={area.id}
                      className={`areas__item ${isActive ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveArea(area.id)}
                      onClick={() => setActiveArea(area.id)}
                    >
                      <span className="areas__name t-h3">{area.name}</span>
                      <span className="areas__count t-label">{area.listings} Listings</span>
                    </li>
                  );
                })}
              </ul>

              <div
                className={`areas__floating-img ${hoveringList ? 'is-visible' : ''}`}
                style={{
                  transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`,
                }}
                aria-hidden="true"
              >
                <img src={currentImg.src} alt="" className="areas__preview-photo" />
                <span className="areas__floating-tag t-label">{activeAreaName}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Stylized Karachi SVG Map */}
          <div className="areas__right">
            <div className="areas__map-card editorial-card">
              <svg viewBox="0 0 550 550" className="areas__map-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M 20 480 Q 90 470 140 430 T 230 400 T 320 450 Q 420 510 520 470"
                  stroke="var(--gold)"
                  strokeWidth="1.5"
                  className="map-coastline"
                  strokeDasharray="1000"
                />
                <path
                  d="M 10 510 Q 80 500 130 460 T 220 430 T 310 480 Q 410 530 530 500"
                  stroke="var(--stone)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text x="64" y="525" fill="var(--muted)" fontSize="11" fontFamily="var(--font-body)" letterSpacing="0.2em">
                  ARABIAN SEA
                </text>

                <path
                  d="M 330 320 L 395 145 L 455 80 L 510 30"
                  stroke="var(--stone)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text x="450" y="52" fill="var(--muted)" fontSize="10" fontFamily="var(--font-body)">
                  M-9 CORRIDOR →
                </text>

                {AREAS.map((area) => {
                  const coord = MAP_COORDS[area.id];
                  if (!coord) return null;
                  const isActive = area.id === activeArea;

                  return (
                    <g
                      key={area.id}
                      className={`map-dot-group ${isActive ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveArea(area.id)}
                      onClick={() => setActiveArea(area.id)}
                    >
                      {isActive && (
                        <circle
                          cx={coord.x}
                          cy={coord.y}
                          r="18"
                          stroke="var(--gold)"
                          strokeWidth="1.25"
                          fill="rgba(168, 130, 47, 0.14)"
                          className="map-pulse-ring"
                        />
                      )}

                      <circle
                        cx={coord.x}
                        cy={coord.y}
                        r={isActive ? 7 : 4.5}
                        fill={isActive ? 'var(--gold)' : 'var(--ink)'}
                        className="map-dot"
                      />

                      <text
                        x={coord.x + 12}
                        y={coord.y + 4}
                        fill={isActive ? 'var(--gold)' : 'var(--ink-soft)'}
                        fontSize={isActive ? '12' : '10'}
                        fontFamily="var(--font-body)"
                        letterSpacing="0.1em"
                        fontWeight={isActive ? '600' : '500'}
                      >
                        {area.name.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="areas__map-caption">
                <span className="t-label">Karachi Metropolitan Advisory Topology</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
