import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero__scan-fill', {
        scaleX: 0,
        duration: 1.1,
        ease: 'power2.inOut',
      })
        .to('.hero__scan-line', {
          opacity: 0,
          duration: 0.3,
        }, '-=0.1')
        .from(
          '.hero__eyebrow',
          { y: 16, opacity: 0, duration: 0.6 },
          '-=0.5'
        )
        .from(
          '.hero__title .word',
          { y: '110%', duration: 0.9, stagger: 0.08, ease: 'power4.out' },
          '-=0.3'
        )
        .from(
          '.hero__sub',
          { y: 20, opacity: 0, duration: 0.7 },
          '-=0.5'
        )
        .from(
          '.hero__actions',
          { y: 20, opacity: 0, duration: 0.7 },
          '-=0.55'
        )
        .from(
          '.hero__stats .stat',
          { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 },
          '-=0.5'
        );

      gsap.to('.hero__glow', {
        x: 60,
        y: -40,
        duration: 8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  // Count-up animation for stats — replays every time the stats
  // scroll into view, resets every time they scroll out of view.
  useEffect(() => {
    const stats = [
      { key: 'projects', target: 40, suffix: '+' },
      { key: 'years', target: 8, suffix: '+' },
      { key: 'disciplines', target: 4, suffix: '' },
      { key: 'inHouse', target: 100, suffix: '%' },
    ];

    const duration = 1800; // ms — same for every stat
    let rafId = null;

    const setToZero = () => {
      stats.forEach(({ key, suffix }) => {
        const el = document.querySelector(`[data-stat="${key}"]`);
        if (el) el.textContent = '0' + suffix;
      });
    };

    const runCountUp = () => {
      if (rafId) cancelAnimationFrame(rafId);

      const els = stats.map(({ key, suffix, target }) => ({
        el: document.querySelector(`[data-stat="${key}"]`),
        suffix,
        target,
      }));

      let startTime = null;

      const tick = (timestamp) => {
        if (startTime === null) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        els.forEach(({ el, target, suffix }) => {
          if (!el) return;
          const current = Math.round(target * eased);
          el.textContent = `${current}${suffix}`;
        });

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const st = ScrollTrigger.create({
      trigger: '.hero__stats',
      start: 'top 85%',
      onEnter: runCountUp,        // scrolling down into view
      onEnterBack: runCountUp,    // scrolling up back into view
      onLeave: setToZero,         // scrolled down past it
      onLeaveBack: setToZero,     // scrolled up above it
    });

    return () => {
      st.kill();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="hero" ref={root}>
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__scan-line" aria-hidden="true">
        <div className="hero__scan-fill" />
      </div>

      <div className="rh-container hero__inner">
        <div className="hero__layout">
          <ServiceInterface />
          <div className="hero__content">
        <span className="hero__eyebrow rh-eyebrow">From concept
to code,
in motion.</span>

        <h1 className="hero__title rh-heading">
          <span className="line">
            <span className="word">We</span> <span className="word">build</span>
          </span>
          <span className="line">
            <span className="word">your</span> <span className="word rh-gradient-text">design</span>
          </span>
          <span className="line">
            <span className="word">into</span> <span className="word">automate</span>
          </span>
        </h1>

        <p className="hero__sub">
          A digital studio building professional web applications, sharp graphic design, and automated AI workflows — engineered with the discipline of precision craftsmanship: refined, tested, and perfected until every detail is exactly right.
        </p>

        <div className="hero__actions">
          <Link to="/contact" className="rh-btn rh-btn-primary">
            Start a project
          </Link>
          <Link to="/portfolio" className="rh-btn rh-btn-ghost">
            View our work
          </Link>
        </div>
          </div>
        </div>

        <div className="hero__stats">
          <div className="stat">
            <span className="stat__num rh-heading" data-stat="projects">0+</span>
            <span className="stat__label">Projects shipped</span>
          </div>
          <div className="stat">
            <span className="stat__num rh-heading" data-stat="years">0+</span>
            <span className="stat__label">Years combined craft</span>
          </div>
          <div className="stat">
            <span className="stat__num rh-heading" data-stat="disciplines">0</span>
            <span className="stat__label">Disciplines</span>
          </div>
          <div className="stat">
            <span className="stat__num rh-heading" data-stat="inHouse">0%</span>
            <span className="stat__label">In-house work</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceInterface() {
  return (
    <div className="service-interface" aria-hidden="true">
      <div className="service-interface__streak" />
      <div className="service-interface__topbar">
        <span className="service-interface__brand"><i /> RH / STUDIO</span>
        <span className="service-interface__status">LIVE</span>
      </div>

      <div className="service-scene service-scene--web">
        <span className="service-scene__label">01 / Web Application Development</span>
        <div className="web-dashboard">
          <div className="web-dashboard__sidebar"><i /><i /><i /><i /></div>
          <div className="web-dashboard__content">
            <div className="web-dashboard__heading"><b /><span /></div>
            <div className="web-dashboard__cards"><i /><i /><i /></div>
            <div className="web-dashboard__chart"><span /><span /><span /><span /><span /><span /><span /></div>
          </div>
        </div>
      </div>

      <div className="service-scene service-scene--graphic">
        <span className="service-scene__label">02 / Graphic Design</span>
        <div className="graphic-workspace">
          <div className="graphic-workspace__type">Aa</div>
          <div className="graphic-workspace__poster"><b>FORM</b><span /><i /></div>
          <div className="graphic-workspace__palette"><i /><i /><i /><i /></div>
        </div>
      </div>

      <div className="service-scene service-scene--automation">
        <span className="service-scene__label">03 / AI &amp; Workflow Automation</span>
        <div className="automation-flow">
          <div className="automation-flow__line automation-flow__line--one" />
          <div className="automation-flow__line automation-flow__line--two" />
          <div className="automation-flow__node automation-flow__node--start">IN</div>
          <div className="automation-flow__node automation-flow__node--ai">AI</div>
          <div className="automation-flow__node automation-flow__node--end">OK</div>
          <span className="automation-flow__pulse" />
        </div>
      </div>

      <div className="service-scene service-scene--ux">
        <span className="service-scene__label">04 / UI/UX Design</span>
        <div className="ux-system">
          <div className="ux-system__nav"><i /><span /><span /></div>
          <div className="ux-system__grid"><i /><i /><i /><i /></div>
          <div className="ux-system__tokens"><span /><span /><span /></div>
        </div>
      </div>
    </div>
  );
}
