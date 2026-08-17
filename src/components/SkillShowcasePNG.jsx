import { useEffect, useRef, useState } from 'react';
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

const DISPLAY_MS = 3200;
const CROSSFADE_MS = 1200;

export default function SkillShowcasePNG() {
  const [active, setActive] = useState(0);
  const [incoming, setIncoming] = useState(-1);
  const timerRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const schedule = () => {
      timerRef.current = setTimeout(() => {
        const nextIdx = (active + 1) % IMAGES.length;
        setIncoming(nextIdx);

        const fadeTimer = setTimeout(() => {
          setActive(nextIdx);
          setIncoming(-1);
          schedule();
        }, CROSSFADE_MS);

        timerRef.current = fadeTimer;
      }, DISPLAY_MS);
    };

    schedule();
    return () => clearTimeout(timerRef.current);
  }, [active]);

  return (
    <div className="skill-png-wrapper" aria-hidden="false">
      {IMAGES.map((img, i) => {
        const isActive = i === active;
        const isFadingIn = i === incoming;

        let state = 'skill-png';
        if (isActive && !isFadingIn) state += ' skill-png--active';
        else if (isFadingIn) state += ' skill-png--entering';
        else state += ' skill-png--hidden';

        return (
          <img
            key={i}
            src={img.src}
            alt={img.alt}
            className={state}
            decoding="async"
            loading={i === 0 ? 'eager' : 'lazy'}
            draggable={false}
          />
        );
      })}
    </div>
  );
}
