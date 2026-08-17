import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import logo from '../assets/logo.svg';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const rootRef = useRef(null);
  const cardRef = useRef(null);

  /* entrance animation */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.login__card', {
        y: 40,
        opacity: 0,
        scale: 0.96,
        duration: 1,
        ease: 'power3.out',
        delay: 0.15,
      });

      gsap.from('.login__left', {
        x: -30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.3,
      });

      gsap.from('.login__field', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        delay: 0.5,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  /* magnetic button */
  useEffect(() => {
    const btn = document.querySelector('.login__submit');
    if (!btn) return;

    const handleMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.15;
      gsap.to(btn, { x, y, duration: 0.3, ease: 'power2.out' });
    };
    const handleLeave = () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    };

    btn.addEventListener('mousemove', handleMove);
    btn.addEventListener('mouseleave', handleLeave);
    return () => {
      btn.removeEventListener('mousemove', handleMove);
      btn.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="login" ref={rootRef}>
      {/* Background effects */}
      <div className="login__glow login__glow--1" aria-hidden="true" />
      <div className="login__glow login__glow--2" aria-hidden="true" />
      <div className="login__grid-bg" aria-hidden="true" />

      <div className="login__card">
        {/* Left side — branding */}
        <div className="login__left">
          <Link to="/" className="login__logo">
            <img src={logo} alt="Render Hue" className="login__logo-img" />
          </Link>

          <h1 className="login__brand">
            RENDER<br />
            <span className="rh-gradient-text">HUE</span>
          </h1>

          <p className="login__tagline">
            From concept to code,<br />in motion.
          </p>

          <div className="login__features">
            <div className="login__feature">
              <span className="login__feature-dot" />
              <span>Web Applications</span>
            </div>
            <div className="login__feature">
              <span className="login__feature-dot" />
              <span>Graphic Design</span>
            </div>
            <div className="login__feature">
              <span className="login__feature-dot" />
              <span>AI Automation</span>
            </div>
          </div>

          <p className="login__copy">
            A digital studio building professional web applications, sharp graphic design,
            and automated AI workflows.
          </p>
        </div>

        {/* Right side — form */}
        <div className="login__right">
          <div className="login__right-inner">
            <span className="login__eyebrow">Welcome back</span>
            <h2 className="login__heading">Sign in to your account</h2>
            <p className="login__subtext">
              Enter your credentials to access the dashboard.
            </p>

            <form className="login__form" onSubmit={handleSubmit}>
              {/* Email */}
              <div className="login__field">
                <label className="login__label" htmlFor="email">Email address</label>
                <div className="login__input-wrap">
                  <svg className="login__input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="login__input"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="login__field">
                <label className="login__label" htmlFor="password">Password</label>
                <div className="login__input-wrap">
                  <svg className="login__input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="login__input"
                    required
                  />
                  <button
                    type="button"
                    className="login__toggle-pw"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="login__toggle-icon">
                        <path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="login__toggle-icon">
                        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Remember me + Forgot */}
              <div className="login__options">
                <label className="login__check">
                  <input type="checkbox" className="login__checkbox" />
                  <span className="login__check-mark" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="login__forgot">Forgot password?</a>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className={`login__submit ${isLoading ? 'login__submit--loading' : ''}`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="login__spinner" />
                ) : (
                  'Sign in'
                )}
              </button>

              {/* Divider */}
              <div className="login__divider">
                <span>or continue with</span>
              </div>

              {/* Social buttons */}
              <div className="login__socials">
                <button type="button" className="login__social-btn" aria-label="Sign in with Google">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </button>
                <button type="button" className="login__social-btn" aria-label="Sign in with GitHub">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </button>
                <button type="button" className="login__social-btn" aria-label="Sign in with Discord">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                </button>
              </div>

              {/* Sign up link */}
              <p className="login__signup">
                Don't have an account?{' '}
                <Link to="/contact" className="login__signup-link">Get started</Link>
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Back to home */}
      <Link to="/" className="login__back">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="login__back-icon">
          <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to home
      </Link>
    </div>
  );
}
