import { useEffect, useRef } from 'react';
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
const FADE_MS = 900;

export default function SkillShowcasePNG() {
  const rootRef = useRef(null);
  const slidesRef = useRef([]);
  const labelRef = useRef(null);
  const scanRef = useRef(null);
  const dotsRef = useRef([]);
  const idxRef = useRef(0);
  const busyRef = useRef(false);
  const timerRef = useRef(null);

  const transition = (to) => {
    if (busyRef.current) return;
    const from = idxRef.current;
    if (from === to) return;

    const fromEl = slidesRef.current[from];
    const toEl = slidesRef.current[to];
    const label = labelRef.current;
    if (!fromEl || !toEl) return;

    busyRef.current = true;

    /* scan line */
    if (scanRef.current) {
      gsap.fromTo(scanRef.current,
        { x: '-100%', opacity: 1 },
        { x: '100%', opacity: 1, duration: 0.45, ease: 'power2.inOut' }
      );
    }

    /* label */
    if (label) {
      gsap.killTweensOf(label);
      gsap.to(label, {
        opacity: 0, y: -5, duration: 0.18, ease: 'power2.in',
        onComplete: () => {
          label.textContent = IMAGES[to].label;
          gsap.fromTo(label,
            { y: 5, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
          );
        },
      });
    }

    /* dots */
    dotsRef.current.forEach((d, i) => {
      if (!d) return;
      gsap.to(d, {
        scale: i === to ? 1.4 : 1,
        opacity: i === to ? 1 : 0.3,
        duration: 0.3,
        ease: 'power2.out',
      });
    });

    /* outgoing slide — fade out */
    gsap.to(fromEl, {
      opacity: 0,
      duration: FADE_MS / 1000,
      ease: 'power2.inOut',
    });

    /* incoming slide — fade in */
    gsap.to(toEl, {
      opacity: 1,
      duration: FADE_MS / 1000,
      ease: 'power2.out',
      onComplete: () => {
        busyRef.current = false;
      },
    });

    idxRef.current = to;
  };

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    /* show first slide */
    const first = slidesRef.current[0];
    if (first) {
      gsap.set(first, { opacity: 1 });
    }

    const tick = () => {
      const next = (idxRef.current + 1) % IMAGES.length;
      transition(next);
      timerRef.current = setTimeout(tick, HOLD_MS + FADE_MS);
    };
    timerRef.current = setTimeout(tick, HOLD_MS + FADE_MS);

    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <div className="ss-showcase" ref={rootRef}>
      <div className="ss-showcase__border" aria-hidden="true" />

      <div className="ss-showcase__frame">
        <div className="ss-showcase__scan" ref={scanRef} aria-hidden="true" />

        {IMAGES.map((img, i) => (
          <img
            key={i}
            ref={(el) => { slidesRef.current[i] = el; }}
            src={img.src}
            alt={img.label}
            className={`ss-showcase__slide${i === 0 ? '' : ' ss-showcase__slide--hidden'}`}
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
            ref={(el) => { dotsRef.current[i] = el; }}
            className={`ss-showcase__dot${i === 0 ? ' ss-showcase__dot--active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => transition(i)}
          />
        ))}
      </div>
    </div>
  );
}
