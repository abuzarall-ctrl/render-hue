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
      /* heading */
      gsap.from('.pp__head', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.pp__head', start: 'top 85%' },
      });

      /* cards staggered with rotation + parallax */
      gsap.utils.toArray('.pp-card').forEach((card, i) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: card, start: 'top 92%', toggleActions: 'play none none none' },
        });

        tl.from(card, {
          y: 100,
          opacity: 0,
          rotateY: i % 2 === 0 ? -8 : 8,
          scale: 0.88,
          duration: 1.2,
          ease: 'power3.out',
          delay: (i % 2) * 0.15,
        });

        /* visual zoom in */
        tl.from(
          card.querySelector('.pp-card__visual'),
          {
            scale: 1.2,
            duration: 0.8,
            ease: 'power2.out',
          },
          '-=0.8'
        );

        /* meta slide up */
        tl.from(
          card.querySelector('.pp-card__meta'),
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
          },
          '-=0.4'
        );
      });

      /* parallax on scroll for visuals */
      gsap.utils.toArray('.pp-card__visual').forEach((visual) => {
        gsap.to(visual, {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: visual.closest('.pp-card'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      });

      /* hover tilt */
      gsap.utils.toArray('.pp-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, {
            rotateY: x * 8,
            rotateX: -y * 8,
            transformPerspective: 900,
            duration: 0.4,
            ease: 'power2.out',
          });
          /* parallax the visual inside */
          const visual = card.querySelector('.pp-card__visual');
          if (visual) {
            gsap.to(visual, {
              x: x * 15,
              y: y * 15,
              scale: 1.06,
              duration: 0.4,
              ease: 'power2.out',
            });
          }
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)' });
          const visual = card.querySelector('.pp-card__visual');
          if (visual) {
            gsap.to(visual, { x: 0, y: 0, scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.5)' });
          }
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
