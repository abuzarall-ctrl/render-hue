import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FiPenTool, FiCode, FiSettings, FiTarget } from 'react-icons/fi';

const VALUES = [
  { title: 'Craft over speed', desc: 'We\'d rather ship something right a week later than ship something average on time.' },
  { title: 'One team, full stack', desc: 'The same people who design your product are the ones who build and automate it.' },
  { title: 'Plain communication', desc: 'No jargon, no padded updates — you always know exactly where a project stands.' },
];

const EXPERTISE = [
  { icon: <FiPenTool />, area: 'Design', detail: 'Visual identity, UI/UX, motion graphics, brand systems' },
  { icon: <FiCode />, area: 'Development', detail: 'React, Node.js, PostgreSQL, full-stack architecture' },
  { icon: <FiSettings />, area: 'Automation', detail: 'n8n workflows, process optimization, API integrations' },
  { icon: <FiTarget />, area: 'Strategy', detail: 'Project scoping, technical roadmaps, vendor coordination' },
];

export default function About() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ab-head', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' });

      gsap.utils.toArray('.ab-fade').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      gsap.utils.toArray('.expertise-item').forEach((item, i) => {
        gsap.from(item, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 88%' },
          delay: (i % 2) * 0.1,
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="about-page" ref={root}>
      <section className="rh-section ab-hero">
        <div className="rh-container ab-head">
          <span className="rh-eyebrow">About Render Hue</span>
          <h1 className="rh-heading ab-hero__title">
            A small studio that<br /><span className="rh-gradient-text">treats every detail</span><br />like it matters.
          </h1>
        </div>
      </section>

      <section className="rh-section ab-story">
        <div className="rh-container ab-story__grid ab-fade">
          <h2 className="rh-heading ab-story__heading">Our approach</h2>
          <div className="ab-story__copy">
            <p>
              Render Hue started from a simple frustration: most studios are
              good at one thing and outsource the rest. That creates seams —
              a beautiful design that doesn't translate to code, or a working
              app with no thought behind how it looks or feels.
            </p>
            <p>
              We work differently. Design, development, and automation happen
              under one roof, by people who talk to each other daily. That
              means fewer handoffs, fewer surprises, and a finished product
              that feels considered from the first pixel to the last line of code.
            </p>
          </div>
        </div>
      </section>

      <section className="rh-section ab-values">
        <div className="rh-container">
          <div className="ab-fade">
            <span className="rh-eyebrow">What guides us</span>
            <h2 className="rh-heading ab-values__title">Three things we won't compromise on</h2>
          </div>

          <div className="ab-values__grid">
            {VALUES.map((v) => (
              <div className="ab-value ab-fade" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rh-section ab-expertise">
        <div className="rh-container">
          <div className="ab-fade">
            <span className="rh-eyebrow">What we do</span>
            <h2 className="rh-heading ab-expertise__title">The disciplines we master</h2>
            <p className="ab-expertise__desc">
              Our team spans design, development, and automation. Each discipline is equally valued and integrated into every project we take on.
            </p>
          </div>

          <div className="expertise-grid">
            {EXPERTISE.map((e) => (
              <div key={e.area} className="expertise-item ab-fade">
                <span className="expertise-icon">{e.icon}</span>
                <h3 className="expertise-area">{e.area}</h3>
                <p className="expertise-detail">{e.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rh-section ab-commitment">
        <div className="rh-container ab-commitment__inner ab-fade">
          <h2 className="rh-heading">A commitment to excellence</h2>
          <p>
            We don't take on projects we can't fully commit to. Every engagement is staffed by our core team — no juniors, no outsourcing. We measure success not by billable hours, but by the impact your product has on your users and your business.
          </p>
        </div>
      </section>
    </div>
  );
}