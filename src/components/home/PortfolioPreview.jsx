import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  { name: 'Northbound Logistics', tag: 'Web Application', hue: 'linear-gradient(135deg, #7c5cff, #3a2a7a)' },
  { name: 'Aurelia Skincare', tag: 'Brand Identity', hue: 'linear-gradient(135deg, #ff8a3d, #7a3a1f)' },
  { name: 'Pulse CRM Sync', tag: 'AI Automation', hue: 'linear-gradient(135deg, #c06aff, #4a2a7a)' },
  { name: 'Hartline Realty', tag: 'Web Application', hue: 'linear-gradient(135deg, #5cb8ff, #1f3a7a)' },
];

export default function PortfolioPreview() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pp__head', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.pp__head', start: 'top 85%' },
      });

      gsap.utils.toArray('.pp-card').forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          delay: (i % 2) * 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 90%' },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="rh-section portfolio-preview" ref={root}>
      <div className="rh-container">
        <div className="pp__head">
          <span className="rh-eyebrow">Selected work</span>
          <h2 className="rh-heading pp__title">Recent renders</h2>
          <Link to="/portfolio" className="pp__viewall">
            View all projects <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="pp-grid">
          {PROJECTS.map((p) => (
            <Link to="/portfolio" key={p.name} className="pp-card">
              <div className="pp-card__visual" style={{ background: p.hue }} />
              <div className="pp-card__meta">
                <h3>{p.name}</h3>
                <span>{p.tag}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
