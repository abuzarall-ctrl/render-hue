import { useEffect, useRef } from 'react';
import gsap from 'gsap';

import uiux from '../assets/Gemini_Generated_Image_c3vn3oc3vn3oc3vn.png';
import graphic from '../assets/Gemini_Generated_Image_cmrwhncmrwhncmrw.png';
import saas from '../assets/Gemini_Generated_Image_kkn5hckkn5hckkn5.png';
import ai from '../assets/Gemini_Generated_Image_ud573wud573wud57.png';

import './SkillShowcase.css';

const IMAGES = [
  { src: uiux, alt: 'UI/UX Design showcase' },
  { src: graphic, alt: 'Graphic Designing showcase' },
  { src: saas, alt: 'SaaS Project showcase' },
  { src: ai, alt: 'AI Automation showcase' },
];

export default function SkillShowcase() {
  const wrap = useRef(null);
  const imgRefs = useRef([]);

  useEffect(() => {
    // Preload images
    IMAGES.forEach(({ src }) => {
      const i = new Image();
      i.src = src;
    });

    const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      // show first image statically
      imgRefs.current.forEach((el, idx) => {
        if (!el) return;
        el.style.opacity = idx === 0 ? '1' : '0';
        el.style.transform = idx === 0 ? 'translateY(0px) scale(1)' : 'translateY(-8px) scale(0.97)';
      });
      return;
    }

    const fadeIn = 1; // seconds (includes subtle materialize)
    const visible = 3.5; // seconds visible
    const fadeOut = 1; // seconds

    const tl = gsap.timeline({ repeat: -1 });

    imgRefs.current.forEach((el, idx) => {
      if (!el) return;
      // ensure starting state
      gsap.set(el, { autoAlpha: 0, scale: 0.97, y: -8, boxShadow: '0px 0px 0px rgba(0,0,0,0)' });

      // reveal
      tl.to(el, { autoAlpha: 1, scale: 1, y: 0, boxShadow: '0px 30px 80px rgba(28,201,160,0.12)', duration: fadeIn, ease: 'power2.out' });
      // stay visible
      tl.to(el, { duration: visible, autoAlpha: 1 }, '+=0');
      // dissolve
      tl.to(el, { autoAlpha: 0, scale: 0.97, y: -8, boxShadow: '0px 0px 0px rgba(0,0,0,0)', duration: fadeOut, ease: 'power2.in' });
    });

    return () => tl.kill();
  }, []);

  return (
    <div className="skill-showcase" ref={wrap} aria-hidden={false}>
      {IMAGES.map((img, i) => (
        <img
          key={i}
          ref={(el) => (imgRefs.current[i] = el)}
          src={img.src}
          alt={img.alt}
          className="skill-showcase__img"
          decoding="async"
          loading="eager"
        />
      ))}
    </div>
  );
}
