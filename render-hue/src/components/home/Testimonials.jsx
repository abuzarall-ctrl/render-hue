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
      gsap.from('.testimonials__head', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.testimonials__head', start: 'top 85%' },
      });

      gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 88%' },
          delay: (i % 2) * 0.1,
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
