import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta__title',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.cta__title', start: 'top 80%' },
        }
      );
      gsap.from('.cta__sub, .cta__actions', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.cta__sub', start: 'top 85%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="rh-section cta" ref={root}>
      <div className="cta__glow" aria-hidden="true" />
      <div className="rh-container cta__inner">
        <h2 className="cta__title rh-heading rh-gradient-text">
          Let's render<br />something real.
        </h2>
        <p className="cta__sub">
          Tell us what you're building. We'll reply within one business day
          with next steps.
        </p>
        <div className="cta__actions">
          <Link to="/contact" className="rh-btn rh-btn-primary">
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}
