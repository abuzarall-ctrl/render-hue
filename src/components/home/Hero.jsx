import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import SkillShowcasePNG from '../SkillShowcasePNG';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: 'power4.out',
        },
      });

      tl.from('.hero__scan-fill', {
        scaleX: 0,
        duration: 1.1,
        ease: 'power2.inOut',
      })
        .to(
          '.hero__scan-line',
          {
            opacity: 0,
            duration: 0.3,
          },
          '-=0.1'
        )
        .from(
          '.hero__eyebrow',
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
          },
          '-=0.5'
        )
        .from(
          '.hero__title .word',
          {
            y: '110%',
            opacity: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power4.out',
          },
          '-=0.3'
        )
        .from(
          '.hero__sub',
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.5'
        )
        .from(
          '.hero__actions',
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.55'
        );

      // Background glow
      gsap.to('.hero__glow', {
        x: 60,
        y: -40,
        duration: 8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Button hover
      const buttons = root.current?.querySelectorAll(
        '.hero__actions .rh-btn'
      );

      buttons?.forEach((btn) => {
        const handleEnter = () => {
          gsap.to(btn, {
            duration: 0.3,
            ease: 'power2.out',
            boxShadow: '0 10px 40px rgba(28, 201, 160, 0.3)',
          });
        };

        const handleLeave = () => {
          gsap.to(btn, {
            duration: 0.3,
            ease: 'power2.out',
            boxShadow: '0 0 0 rgba(28, 201, 160, 0)',
          });
        };

        btn.addEventListener('mouseenter', handleEnter);
        btn.addEventListener('mouseleave', handleLeave);

        btn._heroEnter = handleEnter;
        btn._heroLeave = handleLeave;
      });

      // Image subtle mouse parallax
      const handleMouseMove = (e) => {
        const serviceInterface = root.current?.querySelector(
          '.service-interface'
        );

        if (!serviceInterface) return;

        const rect = serviceInterface.getBoundingClientRect();

        const x =
          (e.clientX - rect.left - rect.width / 2) * 0.025;

        const y =
          (e.clientY - rect.top - rect.height / 2) * 0.025;

        gsap.to(serviceInterface, {
          duration: 0.5,
          x,
          y,
          overwrite: 'auto',
          ease: 'power2.out',
        });
      };

      window.addEventListener('mousemove', handleMouseMove);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);

        buttons?.forEach((btn) => {
          btn.removeEventListener('mouseenter', btn._heroEnter);
          btn.removeEventListener('mouseleave', btn._heroLeave);
          delete btn._heroEnter;
          delete btn._heroLeave;
        });
      };
    }, root);

    return () => ctx.revert();
  }, []);

  // Stats count-up
  useEffect(() => {
    const stats = [
      {
        key: 'projects',
        target: 40,
        suffix: '+',
      },
      {
        key: 'years',
        target: 8,
        suffix: '+',
      },
      {
        key: 'disciplines',
        target: 4,
        suffix: '',
      },
      {
        key: 'inHouse',
        target: 100,
        suffix: '%',
      },
    ];

    const duration = 1800;
    let rafId = null;

    const setToZero = () => {
      stats.forEach(({ key, suffix }) => {
        const el = root.current?.querySelector(
          `[data-stat="${key}"]`
        );

        if (el) {
          el.textContent = `0${suffix}`;
        }
      });
    };

    const runCountUp = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }

      const elements = stats.map(
        ({ key, suffix, target }) => ({
          el: root.current?.querySelector(
            `[data-stat="${key}"]`
          ),
          suffix,
          target,
        })
      );

      let startTime = null;

      const tick = (timestamp) => {
        if (startTime === null) {
          startTime = timestamp;
        }

        const elapsed = timestamp - startTime;
        const progress = Math.min(
          elapsed / duration,
          1
        );

        const eased =
          1 - Math.pow(1 - progress, 3);

        elements.forEach(
          ({ el, target, suffix }) => {
            if (!el) return;

            const current = Math.round(
              target * eased
            );

            el.textContent = `${current}${suffix}`;
          }
        );

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const st = ScrollTrigger.create({
      trigger: root.current?.querySelector(
        '.hero__stats'
      ),
      start: 'top 85%',
      onEnter: runCountUp,
      onEnterBack: runCountUp,
      onLeave: setToZero,
      onLeaveBack: setToZero,
    });

    return () => {
      st.kill();

      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      className="hero"
      ref={root}
    >
      <div
        className="hero__glow"
        aria-hidden="true"
      />

      <div
        className="hero__scan-line"
        aria-hidden="true"
      >
        <div className="hero__scan-fill" />
      </div>

      <div className="rh-container hero__inner">
        <div className="hero__layout">

          {/* LEFT CONTENT */}
          <div className="hero__content">
            <span className="hero__eyebrow rh-eyebrow">
              From concept to code, in motion.
            </span>

            <h1 className="hero__title rh-heading">
              <span className="line">
                <span className="word">
                  We
                </span>{' '}
                <span className="word">
                  build
                </span>
              </span>

              <span className="line">
                <span className="word">
                  your
                </span>{' '}
                <span className="word rh-gradient-text">
                  design
                </span>
              </span>

              <span className="line">
                <span className="word">
                  into
                </span>{' '}
                <span className="word">
                  automation
                </span>
              </span>
            </h1>

            <p className="hero__sub">
              A digital studio building professional
              web applications, sharp graphic design,
              and automated AI workflows — engineered
              with the discipline of precision
              craftsmanship: refined, tested, and
              perfected until every detail is exactly
              right.
            </p>

            <div className="hero__actions">
              <Link
                to="/contact"
                className="rh-btn rh-btn-primary"
              >
                Start a project
              </Link>

              <Link
                to="/portfolio"
                className="rh-btn rh-btn-ghost"
              >
                View our work
              </Link>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="service-interface">
            <SkillShowcasePNG />
          </div>
        </div>

        {/* STATS */}
        <div className="hero__stats">
          <div className="stat">
            <span
              className="stat__num rh-heading"
              data-stat="projects"
            >
              0+
            </span>

            <span className="stat__label">
              Projects shipped
            </span>
          </div>

          <div className="stat">
            <span
              className="stat__num rh-heading"
              data-stat="years"
            >
              0+
            </span>

            <span className="stat__label">
              Years combined craft
            </span>
          </div>

          <div className="stat">
            <span
              className="stat__num rh-heading"
              data-stat="disciplines"
            >
              0
            </span>

            <span className="stat__label">
              Disciplines
            </span>
          </div>

          <div className="stat">
            <span
              className="stat__num rh-heading"
              data-stat="inHouse"
            >
              0%
            </span>

            <span className="stat__label">
              In-house work
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}