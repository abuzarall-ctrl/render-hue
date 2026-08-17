import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'CEO, Northbound Logistics',
    quote: 'Render Hue didn\'t just build our dashboard—they understood our workflow and designed around it. The result was adoption from day one.',
    highlight: true,
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Founder, Aurelia Skincare',
    quote: 'We\'ve worked with dozens of studios. The difference with Render Hue is that they think about brand as something that moves and evolves, not just something that sits still.',
  },
  {
    name: 'Elena Volkov',
    role: 'Operations Lead, Pulse Finance',
    quote: 'The n8n workflow saved us 20 hours per week of manual data entry. What impressed me most was how they explained every integration so we could maintain it ourselves.',
    highlight: true,
  },
  {
    name: 'James Patterson',
    role: 'VP Product, Hartline Realty',
    quote: 'From initial briefing to launch, it was seamless. No disconnects between design and dev. That alignment shows in the final product.',
  },
];

export default function Testimonials() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* heading */
      gsap.from('.testimonials__head', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.testimonials__head', start: 'top 85%' },
      });

      /* cards staggered with quote character reveal */
      gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none' },
        });

        tl.from(card, {
          y: 60,
          opacity: 0,
          rotateX: 6,
          scale: 0.94,
          duration: 1,
          ease: 'power3.out',
          delay: (i % 2) * 0.15,
        });

        /* quote mark pop */
        tl.from(
          card.querySelector('.testimonial-quote'),
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: 'power2.out',
          },
          '-=0.5'
        );

        /* meta slide up */
        tl.from(
          card.querySelector('.testimonial-meta'),
          {
            y: 15,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
          },
          '-=0.3'
        );
      });

      /* hover tilt */
      gsap.utils.toArray('.testimonial-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, {
            rotateY: x * 6,
            rotateX: -y * 6,
            transformPerspective: 800,
            duration: 0.4,
            ease: 'power2.out',
          });
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)' });
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="rh-section testimonials" ref={root}>
      <div className="rh-container">
        <div className="testimonials__head">
          <span className="rh-eyebrow">From our clients</span>
          <h2 className="rh-heading testimonials__title">
            What they're saying about <span className="rh-gradient-text">working with us</span>
          </h2>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className={`testimonial-card ${t.highlight ? 'is-featured' : ''}`}
            >
              <p className="testimonial-quote">"{t.quote}"</p>
              <div className="testimonial-meta">
                <span className="testimonial-name">{t.name}</span>
                <span className="testimonial-role">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
