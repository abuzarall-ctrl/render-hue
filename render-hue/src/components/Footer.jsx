import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="rh-container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__mark">
              <img src={logo} alt="Render Hue" className="footer__mark-logo" />
              RENDER HUE
            </Link>
            <p className="footer__tagline">
              We design, build, and automate the digital work that carries your name.
            </p>
          </div>

          <div className="footer__col">
            <span className="rh-section-label">Services</span>
            <Link to="/services">Web Applications</Link>
            <Link to="/services">Graphic Design</Link>
            <Link to="/services">AI Automation — n8n</Link>
            <Link to="/services">Absolute Guider</Link>
          </div>

          <div className="footer__col">
            <span className="rh-section-label">Studio</span>
            <Link to="/about">About</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer__col">
            <span className="rh-section-label">Connect</span>
            <a href="mailto:hello@renderhue.studio">hello@renderhue.studio</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Instagram</a>
            <a href="#" onClick={(e) => e.preventDefault()}>LinkedIn</a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} Render Hue. All rights reserved.</span>
          <span className="footer__signature">Designed &amp; rendered in-house.</span>
        </div>
      </div>
    </footer>
  );
}
