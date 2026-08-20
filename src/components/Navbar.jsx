import { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import gsap from 'gsap';
import logo from '../assets/logo.svg';

const LINKS = [
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    let lastScroll = 0;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      /* hide/show on scroll direction */
      if (navRef.current) {
        if (y > lastScroll && y > 200) {
          gsap.to(navRef.current, { y: -100, duration: 0.3, ease: 'power2.in' });
        } else {
          gsap.to(navRef.current, { y: 0, duration: 0.4, ease: 'power2.out' });
        }
      }
      lastScroll = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuRef.current) return;
    if (menuOpen) {
      gsap.fromTo(
        menuRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'power3.inOut' }
      );
      gsap.fromTo(
        menuRef.current.querySelectorAll('.mobile-link'),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, delay: 0.2, ease: 'power3.out' }
      );
    }
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} ref={navRef}>
      <div className="navbar__inner rh-container">
        <Link to="/" className="navbar__mark" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="Render Hue" className="navbar__mark-logo" />
          <span className="navbar__mark-text">RENDER HUE</span>
        </Link>

        <nav className="navbar__links" aria-label="Primary">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="rh-btn rh-btn-ghost navbar__cta">
          Start a project
        </Link>

        <button
          className={`navbar__burger ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div
        ref={menuRef}
        id="mobile-navigation"
        className="navbar__mobile"
        role="navigation"
        aria-label="Mobile primary"
          aria-hidden={!menuOpen}
        style={{ clipPath: 'inset(0 0 100% 0)', display: menuOpen ? 'flex' : 'none' }}
      >
        {LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className="mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
        <Link to="/contact" className="mobile-link mobile-link--cta" onClick={() => setMenuOpen(false)}>
          Start a project
        </Link>
      </div>
    </header>
  );
}
