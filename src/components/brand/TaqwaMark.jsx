import { useId, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { prepareDraw } from '../../lib/draw';
import { prefersReducedMotion } from '../../lib/motion';

export const MARK_VIEWBOX = '0 0 1330 930';
export const MARK_RATIO = 930 / 1330;
export const MARK_GROUND_Y = 901;

const TOWERS = [
  'M694,563 L805,627 V718',
  'M378,845 V627 L498,549',
  'M754,513 L932,621 V845',
  'M571,652 V428 L686,313 V598',
  'M498,725 V322 L619,201',
  'M619,362 V64 L746,194 V570',
];

const GRADIENTS = {
  dark: ['#D9B86C', '#D4B26A', '#A8822F'],
  light: ['#D9B86C', '#A8822F', '#7E5F1F'],
};

const GROUND = 'M38,901 H357 L656,602 L955,901 H1295';
const PIECES = {
  'tm-ground-l': 'M357,901 H38',
  'tm-ground-r': 'M955,901 H1295',
  'tm-roof-l': 'M357,901 L656,602',
  'tm-roof-r': 'M955,901 L656,602',
};

export default function TaqwaMark({
  strokeWidth = 27,
  color = 'gradient',
  tone = 'dark',
  animate = false,
  animateOn = 'scroll',
  drawDuration = 2.0,
  drawDelay = 0,
  start = 'top 80%',
  end = 'bottom 30%',
  scrub = false,
  split = false,
  showWindow = true,
  title,
  className = '',
  style,
}) {
  const ref = useRef(null);
  const gid = `tg${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const paint = color === 'gradient' ? `url(#${gid})` : color;

  useGSAP(
    () => {
      if (!animate || prefersReducedMotion()) return;
      const svg = ref.current;
      const strokes = prepareDraw(svg.querySelectorAll('.tm-draw'));
      const win = svg.querySelector('.tm-window');

      const tl = gsap.timeline({
        delay: drawDelay,
        scrollTrigger:
          animateOn === 'scroll'
            ? scrub
              ? { trigger: svg, start, end, scrub: scrub === true ? 1 : scrub }
              : { trigger: svg, start, once: true }
            : undefined,
      });

      tl.to(strokes, {
        strokeDashoffset: 0,
        duration: drawDuration * 0.72,
        stagger: (drawDuration * 0.25) / Math.max(1, strokes.length),
        ease: 'power2.inOut',
      });
      if (win) tl.from(win, { opacity: 0, duration: drawDuration * 0.2, ease: 'power1.out' }, '>-0.1');
    },
    { scope: ref, dependencies: [animate, scrub] },
  );

  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true, focusable: 'false' };

  return (
    <svg
      ref={ref}
      viewBox={MARK_VIEWBOX}
      className={`taqwa-mark ${className}`}
      style={style}
      fill="none"
      strokeLinecap="square"
      strokeLinejoin="miter"
      strokeMiterlimit={4}
      {...a11y}
    >
      {color === 'gradient' && (
        <defs>
          <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={GRADIENTS[tone][0]} />
            <stop offset="55%" stopColor={GRADIENTS[tone][1]} />
            <stop offset="100%" stopColor={GRADIENTS[tone][2]} />
          </linearGradient>
        </defs>
      )}

      {TOWERS.map((d, i) => (
        <path key={i} className="tm-draw tm-tower" d={d} stroke={paint} strokeWidth={strokeWidth} />
      ))}

      {split ? (
        <>
          {Object.entries(PIECES).map(([cls, d]) => (
            <path key={cls} className={`tm-draw ${cls}`} d={d} stroke={paint} strokeWidth={strokeWidth} />
          ))}
          <path className="tm-ground-full" d={GROUND} stroke={paint} strokeWidth={strokeWidth} opacity={0} />
        </>
      ) : (
        <path className="tm-draw tm-ground" d={GROUND} stroke={paint} strokeWidth={strokeWidth} />
      )}

      {showWindow && (
        <g className="tm-window" fill={paint}>
          <path d="M620,765 L650,740 V765 Z" />
          <path d="M694,765 L664,740 V765 Z" />
          <path d="M620,782 H650 V811 H620 Z" />
          <path d="M664,782 H694 V811 H664 Z" />
        </g>
      )}
    </svg>
  );
}
