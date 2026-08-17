import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGlobe, FiLayers, FiCpu, FiCompass } from 'react-icons/fi'; 

gsap.registerPlugin(ScrollTrigger);

// 2. Update the array to hold the Icon components directly
const SERVICES = [
  {
    icon: FiGlobe, // Web Apps Icon
    title: 'Web Applications',
    desc: 'Full-stack products built on React and Node — fast, scalable, and made to handle real traffic.',
  },
  {
    icon: FiLayers, // Graphic Design Icon
    title: 'Graphic Design',
    desc: 'Brand identity, motion graphics, and visual systems that hold together across every surface.',
  },
  {
    icon: FiCpu, // AI Automation Icon
    title: 'AI Automation',
    desc: 'n8n-powered workflows that connect your tools and remove the manual work from your operations.',
  },
  {
    icon: FiCompass, // Absolute Guider Icon
    title: 'Absolute Guider',
    desc: 'End-to-end consulting that guides a project from first sketch to shipped, supported product.',
  },
];

export function Services() {
  // Your existing GSAP animations or setup can stay here...

  return (
    <section className="rh-section">
      <div className="rh-container">
        <div className="services-grid">
          {SERVICES.map((service, index) => {
            // Capitalize the dynamically loaded component variable name
            const IconComponent = service.icon;

            return (
              <div key={index} className="service-card">
                <div className="service-card__header">
                  {/* 3. Render the dynamic React Icon component */}
                  <div className="service-icon__wrapper">
                    <IconComponent size={24} className="service-icon" />
                  </div>
                </div>

                <h3 className="rh-heading">{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPreview() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.sp__head', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.sp__head',
          start: 'top 85%',
        },
      });

      const cards = gsap.utils.toArray('.sp-card');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 80, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
            },
            delay: i * 0.05,
          }
        );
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
          {SERVICES.map((s) => (
            <Link to="/services" key={s.code} className="sp-card">
              <span className="sp-card__code">{s.code}</span>
              <h3 className="sp-card__title">{s.title}</h3>
              <p className="sp-card__desc">{s.desc}</p>
              <span className="sp-card__arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
