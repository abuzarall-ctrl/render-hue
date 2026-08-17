import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import image1 from '../assets/ChatGPT_Image_Aug_14__2026__11_52_25_AM-removebg-preview.png';
import image2 from '../assets/ChatGPT_Image_Aug_14__2026__11_52_32_AM-removebg-preview.png';
import image3 from '../assets/ChatGPT_Image_Aug_14__2026__11_52_39_AM-removebg-preview.png';
import image4 from '../assets/ChatGPT_Image_Aug_14__2026__11_57_26_AM-removebg-preview.png';
import './SkillShowcasePNG.css';

const IMAGES = [
  { src: image1, label: 'UI/UX Design' },
  { src: image2, label: 'Graphic Design' },
  { src: image3, label: 'SaaS Dashboard' },
  { src: image4, label: 'AI Automation' },
];

const HOLD_MS = 3600;
const TRANSITION_MS = 1000;

const KB_PRESETS = [
  { from: { scale: 1, x: -2, y: -1 }, to: { scale: 1.12, x: 2, y: 1 } },
  { from: { scale: 1.08, x: 2, y: 1 }, to: { scale: 1, x: -2, y: -1 } },
  { from: { scale: 1, x: 1, y: 2 }, to: { scale: 1.1, x: -1, y: -2 } },
  { from: { scale: 1.06, x: -1, y: 2 }, to: { scale: 1, x: 1, y: -2 } },
];

export default function SkillShowcasePNG() {
  const rootRef = useRef(null);
  const slideRefs = useRef([]);
  const labelRef = useRef(null);
  const scanRef = useRef(null);
  const dotRefs = useRef([]);
  const activeRef = useRef(0);
  const timerRef = useRef(null);
  const kbTweenRef = useRef(null);
  const transitioningRef = useRef(false);

  const goTo = useCallback((nextIdx) => {
    if (transitioningRef.current) return;

    const root = rootRef.current;
    if (!root) return;

    const prevIdx = activeRef.current;
    if (prevIdx === nextIdx) return;

    const prevSlide = slideRefs.current[prevIdx];
    const nextSlide = slideRefs.current[nextIdx];
    const label = labelRef.current;
    const scan = scanRef.current;

    if (!prevSlide || !nextSlide) return;

    transitioningRef.current = true;

    if (kbTweenRef.current) {
      kbTweenRef.current.kill();
    }

    /* Scan-line sweep */
    if (scan) {
      gsap.fromTo(scan,
        { x: '-100%', opacity: 1 },
        { x: '100%', opacity: 1, duration: 0.5, ease: 'power2.inOut' }
      );
    }

    /* Set the correct label text IMMEDIATELY */
    if (label) {
      label.textContent = IMAGES[nextIdx].label;
    }

    /* Fade out label first */
    if (label) {
      gsap.to(label, {
        opacity: 0,
        y: -6,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          gsap.fromTo(label,
            { y: 6, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }
          );
        }
      });
    }

    /* Dots */
    dotRefs.current.forEach((dot, i) => {
      if (!dot) return;
      gsap.to(dot, {
        scale: i === nextIdx ? 1.4 : 1,
        opacity: i === nextIdx ? 1 : 0.35,
        duration: 0.35,
        ease: 'power2.out',
      });
    });

    /* Outgoing slide: fade out + scale up */
    gsap.to(prevSlide, {
      scale: 1.08,
      opacity: 0,
      duration: TRANSITION_MS / 1000,
      ease: 'power2.inOut',
    });

    /* Incoming slide: fade in from slightly smaller */
    gsap.fromTo(nextSlide,
      { opacity: 0, scale: 0.92, y: 12 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: TRANSITION_MS / 1000,
        ease: 'power3.out',
        onComplete: () => {
          transitioningRef.current = false;
        }
      }
    );

    /* Ken Burns on incoming */
    const kb = KB_PRESETS[nextIdx % KB_PRESETS.length];
    gsap.set(nextSlide, { ...kb.from, opacity: 0 });
    kbTweenRef.current = gsap.to(nextSlide, {
      ...kb.to,
      duration: HOLD_MS / 1000,
      ease: 'none',
      delay: TRANSITION_MS / 1000,
    });

    activeRef.current = nextIdx;
  }, []);

  /* Auto-advance */
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const tick = () => {
      const next = (activeRef.current + 1) % IMAGES.length;
      goTo(next);
      timerRef.current = setTimeout(tick, HOLD_MS + TRANSITION_MS);
    };

    /* Initial Ken Burns on first slide */
    const firstKb = KB_PRESETS[0];
    if (slideRefs.current[0]) {
      gsap.set(slideRefs.current[0], { ...firstKb.from, opacity: 1 });
      kbTweenRef.current = gsap.to(slideRefs.current[0], {
        ...firstKb.to,
        duration: HOLD_MS / 1000,
        ease: 'none',
      });
    }

    timerRef.current = setTimeout(tick, HOLD_MS + TRANSITION_MS);

    return () => {
      clearTimeout(timerRef.current);
      if (kbTweenRef.current) kbTweenRef.current.kill();
    };
  }, [goTo]);

  return (
    <div className="ss-showcase" ref={rootRef}>
      <div className="ss-showcase__border" aria-hidden="true" />

      <div className="ss-showcase__frame">
        <div className="ss-showcase__scan" ref={scanRef} aria-hidden="true" />

        {IMAGES.map((img, i) => (
          <img
            key={i}
            ref={(el) => { slideRefs.current[i] = el; }}
            src={img.src}
            alt={img.label}
            className={`ss-showcase__slide ${i === 0 ? '' : 'ss-showcase__slide--hidden'}`}
            draggable={false}
            decoding="async"
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        ))}

        <div className="ss-showcase__fade" aria-hidden="true" />
      </div>

      <p className="ss-showcase__label" ref={labelRef}>
        {IMAGES[0].label}
      </p>

      <div className="ss-showcase__dots">
        {IMAGES.map((_, i) => (
          <button
            key={i}
            ref={(el) => { dotRefs.current[i] = el; }}
            className={`ss-showcase__dot ${i === 0 ? 'ss-showcase__dot--active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
