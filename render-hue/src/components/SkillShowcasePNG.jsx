import { useEffect, useState } from 'react';
import uiux from '../assets/Gemini_Generated_Image_c3vn3oc3vn3oc3vn.png';
import graphic from '../assets/Gemini_Generated_Image_cmrwhncmrwhncmrw.png';
import saas from '../assets/Gemini_Generated_Image_kkn5hckkn5hckkn5.png';
import ai from '../assets/Gemini_Generated_Image_ud573wud573wud57.png';
import './SkillShowcasePNG.css';

const IMAGES = [
  { src: uiux, alt: 'UI/UX Design showcase' },
  { src: graphic, alt: 'Graphic Designing showcase' },
  { src: saas, alt: 'SaaS Project showcase' },
  { src: ai, alt: 'AI Automation showcase' },
];

export default function SkillShowcasePNG() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // preload
    IMAGES.forEach((i) => {
      const im = new Image();
      im.src = i.src;
    });

    const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const visibleMs = 3500;
    const fadeMs = 1000;

    let hideTimer = null;
    let nextTimer = null;

    const schedule = () => {
      hideTimer = setTimeout(() => setVisible(false), visibleMs);
      nextTimer = setTimeout(() => {
        setIndex((p) => (p + 1) % IMAGES.length);
        setVisible(true);
      }, visibleMs + fadeMs);
    };

    schedule();

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(nextTimer);
    };
  }, [index]);

  return (
    <div className="skill-png-wrapper" aria-hidden={false}>
      {IMAGES.map((img, i) => (
        <img
          key={i}
          src={img.src}
          alt={img.alt}
          className={`skill-png ${i === index && visible ? 'on' : 'off'}`}
          decoding="async"
          loading={i === 0 ? 'eager' : 'lazy'}
        />
      ))}
    </div>
  );
}
