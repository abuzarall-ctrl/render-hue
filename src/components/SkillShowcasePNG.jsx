import { useEffect, useState } from 'react';
import image1 from '../assets/ChatGPT_Image_Aug_14__2026__11_52_25_AM-removebg-preview.png';
import image2 from '../assets/ChatGPT_Image_Aug_14__2026__11_52_32_AM-removebg-preview.png';
import image3 from '../assets/ChatGPT_Image_Aug_14__2026__11_52_39_AM-removebg-preview.png';
import image4 from '../assets/ChatGPT_Image_Aug_14__2026__11_57_26_AM-removebg-preview.png';
import './SkillShowcasePNG.css';

const IMAGES = [
  { src: image1, alt: 'Showcase image 1' },
  { src: image2, alt: 'Showcase image 2' },
  { src: image3, alt: 'Showcase image 3' },
  { src: image4, alt: 'Showcase image 4' },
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
