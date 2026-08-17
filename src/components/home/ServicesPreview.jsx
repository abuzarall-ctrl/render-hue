import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGlobe, FiLayers, FiCpu, FiCompass } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    icon: FiGlobe,
    code: 'RH-01',
    title: 'Web Applications',
    desc: 'Full-stack products built on React and Node — fast, scalable, and made to handle real traffic.',
  },
  {
    icon: FiLayers,
    code: 'RH-02',
    title: 'Graphic Design',
    desc: 'Brand identity, motion graphics, and visual systems that hold together across every surface.',
  },
  {
    icon: FiCpu,
    code: 'RH-03',
    title: 'AI Automation',
    desc: 'n8n-powered workflows that connect your tools and remove the manual work from your operations.',
  },
  {
    icon: FiCompass,
    code: 'RH-04',
    title: 'Absolute Guider',
    desc: 'End-to-end consulting that guides a project from first sketch to shipped, supported product.',
  },
];

export default function ServicesPreview() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* heading reveal */
      gsap.from('.sp__head', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.sp__head', start: 'top 85%' },
      });

      /* cards staggered reveal with scale + rotation */
      const cards = gsap.utils.toArray('.sp-card');
      cards.forEach((card, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        });

        tl.from(card, {
          y: 80,
          opacity: 0,
          rotateX: 8,
          scale: 0.92,
          duration: 1,
          ease: 'power3.out',
          delay: i * 0.1,
        });

        /* inner elements stagger */
        tl.from(
          card.querySelectorAll('.sp-card__code, .sp-card__title, .sp-card__desc, .sp-card__arrow'),
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '-=0.5'
        );
      });

      /* magnetic hover on cards */
      cards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.04;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.04;
          gsap.to(card, { x, y, duration: 0.4, ease: 'power2.out' });
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)' });
        });
      });

      /* animated border line on hover */
      cards.forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.fromTo(card, { '--border-progress': '0%' }, { '--border-progress': '100%', duration: 0.6, ease: 'power2.out' });
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="rh-section services-preview" ref={root}>
      <div className="rh-container">
        <div className="sp__head">
          <span className="rh-eyebrow">What we do</span>
          <h2 className="rh-heading sp__title">
            Four disciplines.<br />One studio.
          </h2>
        </div>

        <div className="sp-grid">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <Link to="/services" key={s.code} className="sp-card">
                <span className="sp-card__code">{s.code}</span>
                <div className="sp-card__icon">
                  <Icon size={22} />
                </div>
                <h3 className="sp-card__title">{s.title}</h3>
                <p className="sp-card__desc">{s.desc}</p>
                <span className="sp-card__arrow" aria-hidden="true">→</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
