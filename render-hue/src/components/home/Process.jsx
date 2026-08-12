import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const STEPS = [
  {
    n: '01',
    title: 'Frame',
    desc: 'We scope the project — goals, audience, and the technical shape of what we\'re building.',
  },
  {
    n: '02',
    title: 'Render',
    desc: 'Design and development run in parallel. You see real screens, not just mockups, early.',
  },
  {
    n: '03',
    title: 'Grade',
    desc: 'We test, refine, and tune every interaction until it feels intentional, not just functional.',
  },
  {
    n: '04',
    title: 'Release',
    desc: 'Ship to production with monitoring, documentation, and a clear path for what comes next.',
  },
];

// Lower = faster scroll-through. 100 was 1 full screen of scroll per panel.
const SCROLL_PER_PANEL = 30;

export default function Process() {
  const root = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.process-panel');
      const mm = gsap.matchMedia();

      mm.add('(min-width: 500px)', () => {
        const st = ScrollTrigger.create({
          trigger: trackRef.current,
          start: 'top top',
          end: () => `+=${(panels.length - 1) * SCROLL_PER_PANEL}%`,
          pin: true,
          scrub: 1,
        });

        panels.forEach((panel, i) => {
          if (i === 0) return;
          const stepHeight = window.innerHeight * (SCROLL_PER_PANEL / 100);
          gsap.fromTo(
            panel,
            { autoAlpha: 0, scale: 0.85, zIndex: i },
            {
              autoAlpha: 1,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: trackRef.current,
                start: `top+=${(i - 1) * stepHeight} top`,
                end: `top+=${i * stepHeight} top`,
                scrub: true,
              },
            }
          );
        });

        return () => st.kill();
      });

      mm.add('(max-width: 899px)', () => {
        panels.forEach((panel) => {
          gsap.from(panel, {
            y: 50,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: panel, start: 'top 85%' },
          });
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="rh-section process" ref={root}>
      <div className="rh-container">
        <div className="process__head">
          <span className="rh-eyebrow">How we work</span>
          <h2 className="rh-heading process__title">The render pipeline</h2>
        </div>
      </div>

      <div className="process-track" ref={trackRef}>
        {STEPS.map((step, i) => (
          <div
            className="process-panel"
            key={step.n}
            style={{ zIndex: i + 1 }}
          >
            <div className="rh-container process-panel__inner">
              <span className="process-panel__num rh-heading">{step.n}</span>
              <h3 className="process-panel__title rh-heading">{step.title}</h3>
              <p className="process-panel__desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}