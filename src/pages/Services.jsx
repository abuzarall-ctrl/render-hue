import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const SERVICES = [
  {
    code: '01 / WA',
    title: 'Web Applications',
    desc: 'Full-stack products engineered on React, Node, and PostgreSQL — built to handle real users, real data, and real growth.',
    points: ['Custom web apps & dashboards', 'API design & integrations', 'Performance & scaling', 'Ongoing maintenance'],
  },
  {
    code: '02 / GD',
    title: 'Graphic Design',
    desc: 'Visual identity systems — logos, brand language, and motion design that stay consistent everywhere your brand shows up.',
    points: ['Brand identity & logo systems', 'Marketing & social assets', 'Motion graphics', 'Print & packaging'],
  },
  {
    code: '03 / AI',
    title: 'AI Automation — n8n',
    desc: 'Workflow automation that connects your tools and removes repetitive manual work from your team\'s day.',
    points: ['Custom n8n workflows', 'Tool & API integrations', 'AI-assisted data pipelines', 'Process audits'],
  },
  {
    code: '04 / AG',
    title: 'Absolute Guider',
    desc: 'Hands-on consulting that walks a project from first idea through to a supported, shipped product.',
    points: ['Technical strategy', 'Project scoping & roadmaps', 'Vendor & team coordination', 'Post-launch support'],
  },
];

export default function Services() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-head', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.svc-row').forEach((row) => {
        gsap.from(row, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 88%' },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="services-page" ref={root}>
      <section className="rh-section svc-hero">
        <div className="rh-container svc-head">
          <span className="rh-eyebrow">Services</span>
          <h1 className="rh-heading svc-hero__title">
            What we build, <span className="rh-gradient-text">in detail</span>
          </h1>
          <p className="svc-hero__sub">
            Four disciplines, one studio. Every engagement is run by the same
            people from kickoff to handoff — no hand-offs between disconnected teams.
          </p>
        </div>
      </section>

      <section className="svc-list">
        <div className="rh-container">
          {SERVICES.map((s) => (
            <div className="svc-row" key={s.code}>
              <div className="svc-row__left">
                <span className="svc-row__code">{s.code}</span>
                <h2 className="svc-row__title rh-heading">{s.title}</h2>
              </div>
              <div className="svc-row__right">
                <p className="svc-row__desc">{s.desc}</p>
                <ul className="svc-row__points">
                  {s.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rh-section svc-cta">
        <div className="rh-container svc-cta__inner">
          <h2 className="rh-heading">Not sure which service fits?</h2>
          <p>Tell us what you're trying to solve — we'll point you the right direction.</p>
          <Link to="/contact" className="rh-btn rh-btn-primary">Talk to us</Link>
        </div>
      </section>
    </div>
  );
}
