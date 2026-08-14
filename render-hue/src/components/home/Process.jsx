import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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

// Lower = faster scroll-through. 100 is one full screen of scroll per panel.
const SCROLL_PER_PANEL = 45;
const PANEL_TRANSITION_DURATION = 0.8;
const LATER_PANEL_TRANSITION_DURATION = 1.05;

export default function Process() {
  const root = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.process-panel');
      const mm = gsap.matchMedia();

      mm.add('(min-width: 500px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top top',
            end: () => `+=${(panels.length - 1) * SCROLL_PER_PANEL}%`,
            scrub: 1,
            pin: true,
          },
        });

        // Panel 1 (Frame) starts visible
        gsap.set(panels[0], { autoAlpha: 1, scale: 1, zIndex: 1 });

        // Each step gets one complete, equal-length transition. Keeping the
        // outgoing panel at the same timeline position prevents title/text
        // from lingering beneath the incoming panel.
        panels.forEach((panel, i) => {
          if (i === 0) return;
          const transitionStart = i === 1
            ? 0
            : PANEL_TRANSITION_DURATION + (i - 2) * LATER_PANEL_TRANSITION_DURATION;
          const transitionDuration = i === 1
            ? PANEL_TRANSITION_DURATION
            : LATER_PANEL_TRANSITION_DURATION;

          tl.fromTo(
            panel,
            { autoAlpha: 0, scale: 0.85 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: transitionDuration,
              ease: 'power1.out',
            },
            transitionStart
          );

          tl.to(
            panels[i - 1],
            {
              autoAlpha: 0,
              scale: 0.95,
              duration: transitionDuration,
              ease: 'power1.out',
            },
            transitionStart
          );
        });
      });

      mm.add('(max-width: 899px)', () => {
        panels.forEach((panel, i) => {
          gsap.from(panel, {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: i * 0.12,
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
