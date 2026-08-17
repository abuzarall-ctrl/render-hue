import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const root = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* title reveal with split */
      const title = document.querySelector('.cta__title');
      if (title) {
        gsap.from(title, {
          y: 60,
          opacity: 0,
          scale: 0.9,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: title, start: 'top 82%' },
        });
      }

      /* sub + actions stagger */
      gsap.from('.cta__sub, .cta__actions', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.cta__sub', start: 'top 88%' },
      });

      /* glow pulse */
      gsap.to('.cta__glow', {
        scale: 1.15,
        opacity: 0.6,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      /* floating particles */
      const particles = document.querySelectorAll('.cta__particle');
      particles.forEach((p, i) => {
        gsap.to(p, {
          y: -20 - i * 8,
          x: Math.sin(i) * 15,
          duration: 2 + i * 0.5,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: i * 0.3,
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  /* magnetic button */
  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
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

  return (
    <section className="rh-section cta" ref={root}>
      <div className="cta__glow" aria-hidden="true" />
      <div className="cta__particles" aria-hidden="true">
        <span className="cta__particle" />
        <span className="cta__particle" />
        <span className="cta__particle" />
        <span className="cta__particle" />
        <span className="cta__particle" />
        <span className="cta__particle" />
      </div>
      <div className="rh-container cta__inner">
        <h2 className="cta__title rh-heading rh-gradient-text">
          Let's render<br />something real.
        </h2>
        <p className="cta__sub">
          Tell us what you're building. We'll reply within one business day
          with next steps.
        </p>
        <div className="cta__actions">
          <Link to="/contact" className="rh-btn rh-btn-primary" ref={btnRef}>
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}
