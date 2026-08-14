import { useEffect, useState } from 'react';
import logo from '../assets/logo.svg';

const LOADER_DURATION = 2300;
const EXIT_DURATION = 500;

export default function Preloader({ onComplete }) {
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setIsLeaving(true), LOADER_DURATION);
    const completeTimer = window.setTimeout(onComplete, LOADER_DURATION + EXIT_DURATION);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className={`preloader ${isLeaving ? 'preloader--leaving' : ''}`} aria-label="Loading Render Hue">
      <div className="preloader__grid" aria-hidden="true" />
      <div className="preloader__content">
        <div className="preloader__mark-wrap" aria-hidden="true">
          <span className="preloader__orbit preloader__orbit--outer" />
          <span className="preloader__orbit preloader__orbit--inner" />
          <img className="preloader__logo" src={logo} alt="" />
        </div>
        <p className="preloader__brand">RENDER HUE</p>
        <div className="preloader__skills" aria-label="Our capabilities">
          <span>DESIGN</span>
          <span>BUILD</span>
          <span>AUTOMATE</span>
        </div>
        <div className="preloader__progress" aria-hidden="true"><span /></div>
      </div>
    </div>
  );
}
