import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { EASE_INOUT, prefersReducedMotion } from '../../lib/motion';
import Icon from './Icon';
import './BeforeAfter.css';

export default function BeforeAfter({
  beforeImage,
  afterImage,
  beforeLabel = 'EXTERIOR FACADE',
  afterLabel = 'CURATED INTERIOR',
  className = '',
}) {
  const containerRef = useRef(null);
  const [sliderPos, setSliderPos] = useState(50);
  const isDragging = useRef(false);

  // Clip-path wipe reveal whenever a new project image mounts, plus handle intro
  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return undefined;

      if (prefersReducedMotion()) {
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
        return undefined;
      }

      gsap.fromTo(
        el,
        { clipPath: 'inset(0% 100% 0% 0% round 24px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 0.9, ease: EASE_INOUT },
      );

      const proxy = { val: 78 };
      gsap.to(proxy, {
        val: 50,
        duration: 1.3,
        delay: 0.25,
        ease: 'expo.out',
        onUpdate: () => setSliderPos(proxy.val),
      });

      return undefined;
    },
    { scope: containerRef, dependencies: [beforeImage?.src] },
  );

  const handlePointerMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(6, Math.min(94, (x / rect.width) * 100));
    setSliderPos(percent);
  }, []);

  useEffect(() => {
    const handleMove = (e) => {
      if (!isDragging.current) return;
      handlePointerMove(e.clientX);
    };
    const handleUp = () => {
      isDragging.current = false;
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [handlePointerMove]);

  const onPointerDown = (e) => {
    isDragging.current = true;
    handlePointerMove(e.clientX);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      setSliderPos((prev) => Math.max(6, prev - 5));
    } else if (e.key === 'ArrowRight') {
      setSliderPos((prev) => Math.min(94, prev + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      className={`before-after ${className}`}
      data-cursor="drag"
      onPointerDown={onPointerDown}
      role="region"
      aria-label="Dual-perspective property comparison"
    >
      <div className="ba-layer ba-layer--after">
        <img
          src={afterImage.src}
          srcSet={afterImage.srcSet}
          sizes="(max-width: 767px) 92vw, 55vw"
          alt={afterImage.alt}
          className="ba-img"
          loading="lazy"
        />
        <span className="ba-badge ba-badge--right t-label">{afterLabel}</span>
      </div>

      <div
        className="ba-layer ba-layer--before"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img
          src={beforeImage.src}
          srcSet={beforeImage.srcSet}
          sizes="(max-width: 767px) 92vw, 55vw"
          alt={beforeImage.alt}
          className="ba-img"
          loading="lazy"
        />
        <span className="ba-badge ba-badge--left t-label">{beforeLabel}</span>
      </div>

      <div
        className="ba-divider"
        style={{ left: `${sliderPos}%` }}
        tabIndex={0}
        role="slider"
        aria-valuenow={Math.round(sliderPos)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Comparison slider position"
        onKeyDown={handleKeyDown}
      >
        <div className="ba-line" />
        <div className="ba-handle" aria-hidden="true">
          <Icon name="chevronLeft" size={16} strokeWidth={1.5} />
          <Icon name="chevronRight" size={16} strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}
