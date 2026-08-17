import { useEffect, useRef, useState } from 'react';
import logo from '../assets/logo.svg';

const LOADER_DURATION = 2800;
const EXIT_DURATION = 800;

export default function Preloader({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState('loading');
  const rafRef = useRef(null);

  useEffect(() => {
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / LOADER_DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setPercent(Math.round(eased * 100));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    const leaveTimer = setTimeout(() => setPhase('exiting'), LOADER_DURATION);
    const completeTimer = setTimeout(onComplete, LOADER_DURATION + EXIT_DURATION);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(leaveTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className={`preloader preloader--${phase}`} aria-label="Loading Render Hue">
      <div className="preloader__grid" aria-hidden="true" />
      <div className="preloader__glow" aria-hidden="true" />

      <div className="preloader__content">
        <div className="preloader__mark-wrap" aria-hidden="true">
          <span className="preloader__ring preloader__ring--1" />
          <span className="preloader__ring preloader__ring--2" />
          <span className="preloader__ring preloader__ring--3" />
          <img className="preloader__logo" src={logo} alt="" />
        </div>

        <p className="preloader__brand">RENDER HUE</p>

        <div className="preloader__counter">
          <span className="preloader__counter-num">{percent}</span>
          <span className="preloader__counter-pct">%</span>
        </div>

        <div className="preloader__skills" aria-label="Our capabilities">
          <span>DESIGN</span>
          <span className="preloader__dot" />
          <span>BUILD</span>
          <span className="preloader__dot" />
          <span>AUTOMATE</span>
        </div>

        <div className="preloader__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${percent / 100})` }} />
        </div>
      </div>

      <div className="preloader__curtain preloader__curtain--left" aria-hidden="true" />
      <div className="preloader__curtain preloader__curtain--right" aria-hidden="true" />
    </div>
  );
}
