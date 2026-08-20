import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CATEGORIES = ['All', 'Web Applications', 'Graphic Design', 'AI Automation'];

const FALLBACK_PROJECTS = [
  { name: 'Northbound Logistics', category: 'Web Applications', desc: 'Fleet management dashboard with real-time tracking, route optimization, and driver coordination for a regional freight company.', hue: 'linear-gradient(135deg, #8a73ff, #2a1f5c)' },
  { name: 'Aurelia Skincare', category: 'Graphic Design', desc: 'Full brand identity system including logo, packaging design, social media templates, and retail signage for a luxury skincare line.', hue: 'linear-gradient(135deg, #ff9e47, #6b3315)' },
  { name: 'Pulse CRM Sync', category: 'AI Automation', desc: 'Custom n8n workflow connecting CRM, email marketing, and billing systems with real-time data synchronization.', hue: 'linear-gradient(135deg, #c06aff, #3a1f5c)' },
  { name: 'Hartline Realty', category: 'Web Applications', desc: 'MLS listings platform with advanced map search, agent portal, and automated property data feeds for a mid-market brokerage.', hue: 'linear-gradient(135deg, #5cb8ff, #1a2f5c)' },
  { name: 'Marrow Coffee Co.', category: 'Graphic Design', desc: 'Logo design, packaging system, retail signage, and brand guidelines for a specialty coffee roaster with two locations.', hue: 'linear-gradient(135deg, #ffb35c, #6b4015)' },
  { name: 'Ledgerline Finance', category: 'Web Applications', desc: 'Internal reporting and analytics platform replacing a complex spreadsheet system for a 50-person accounting firm.', hue: 'linear-gradient(135deg, #8a73ff, #ff9e47)' },
  { name: 'Onboard Ops', category: 'AI Automation', desc: 'Automated employee onboarding pipeline across five tools including HR, payroll, communication, and knowledge management systems.', hue: 'linear-gradient(135deg, #5cffb0, #1a5c3a)' },
  { name: 'Verge Studio Reel', category: 'Graphic Design', desc: 'Motion graphics, animated brand identity, and showreel production for a creative agency\'s client pitches and portfolio site.', hue: 'linear-gradient(135deg, #ff5c8a, #5c1a3a)' },
  { name: 'Cartwell & Co.', category: 'Web Applications', desc: 'E-commerce storefront built with React and Node, featuring custom inventory management and real-time order tracking.', hue: 'linear-gradient(135deg, #c06aff, #5cb8ff)' },
  { name: 'Zenith Analytics', category: 'Web Applications', desc: 'Real-time analytics dashboard for SaaS companies with customizable reports and data export capabilities.', hue: 'linear-gradient(135deg, #00d9ff, #1a4a5c)' },
  { name: 'Stellar Brand Studio', category: 'Graphic Design', desc: 'Complete brand overhaul including visual identity, marketing collateral, and web-ready asset library for a design consultancy.', hue: 'linear-gradient(135deg, #ff00dd, #5c1a3a)' },
  { name: 'Process Automation Hub', category: 'AI Automation', desc: 'Enterprise workflow automation solution connecting 8+ business tools for a mid-market manufacturing company.', hue: 'linear-gradient(135deg, #8a73ff, #1a5c3a)' },
];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const gridRef = useRef(null);

  useEffect(() => {
    fetch('/api/portfolio')
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Portfolio unavailable')))
      .then((items) => setProjects(items))
      .catch(() => undefined);
  }, []);

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category === active);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pf-head', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' });
      gsap.from('.pf-desc', { y: 20, opacity: 0, duration: 0.8, delay: 0.15, ease: 'power3.out' });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.pf-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' }
    );
  }, [active]);

  return (
    <div className="portfolio-page">
      <section className="rh-section pf-hero">
        <div className="rh-container pf-head">
          <span className="rh-eyebrow">Portfolio</span>
          <h1 className="rh-heading pf-hero__title">Work we're <span className="rh-gradient-text">proud to show</span></h1>
          <p className="pf-desc">
            A selection of recent projects spanning web applications, brand design, and workflow automation.
            Each one represents our commitment to thoughtful design and reliable engineering.
          </p>
        </div>
      </section>

      <section className="pf-body">
        <div className="rh-container">
          <div className="pf-filters" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                className={`pf-filter ${active === cat ? 'is-active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="pf-grid" ref={gridRef}>
            {filtered.map((p) => (
              <article className="pf-card" key={p.name}>
                <div
                  className="pf-card__visual"
                  style={{ background: p.hue || 'var(--rh-gradient)' }}
                  role="img"
                  aria-label={p.mediaAlt || `${p.name} project preview`}
                >
                  {p.mediaUrl && <img src={p.mediaUrl} alt={p.mediaAlt || ''} loading="lazy" />}
                </div>
                <div className="pf-card__body">
                  <span className="pf-card__cat">{p.category}</span>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="pf-empty">No projects in this category yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
