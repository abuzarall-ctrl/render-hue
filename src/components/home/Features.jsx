import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  HiOutlineLightningBolt,
  HiOutlineCursorClick,
  HiOutlineRefresh,
  HiOutlineTrendingUp,
  HiOutlineUserGroup,
  HiOutlineSparkles,
} from 'react-icons/hi';

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    icon: HiOutlineLightningBolt,
    title: 'Full-Stack Solutions',
    desc: 'From design to deployment, we handle every layer of your product with the same discipline and care.',
  },
  {
    icon: HiOutlineCursorClick,
    title: 'Purpose-Built Interfaces',
    desc: 'Every pixel serves a function. We design for your users, not for trends or templates.',
  },
  {
    icon: HiOutlineRefresh,
    title: 'Automated Workflows',
    desc: 'n8n workflows that connect your tools and eliminate repetitive manual work from your team.',
  },
  {
    icon: HiOutlineTrendingUp,
    title: 'Built to Scale',
    desc: 'Architected for growth. Our applications handle real users, real data, and real traffic.',
  },
  {
    icon: HiOutlineUserGroup,
    title: 'True Partnership',
    desc: 'No handoffs. The same people who design your product build and maintain it.',
  },
  {
    icon: HiOutlineSparkles,
    title: 'Launch Ready',
    desc: 'We don\'t disappear after launch. Monitoring, support, and a clear roadmap for what\'s next.',
  },
];

export default function Features() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* heading */
      gsap.from('.features__head', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.features__head',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      /* feature items with 3D tilt entrance */
      gsap.utils.toArray('.feature-item').forEach((item, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'top 92%',
            toggleActions: 'play none none none',
          },
        });

        tl.from(item, {
          y: 60,
          opacity: 0,
          rotateX: 12,
          scale: 0.9,
          duration: 1,
          ease: 'power3.out',
          delay: (i % 3) * 0.12,
        });

        /* icon pop */
        tl.from(
          item.querySelector('.feature-icon'),
          {
            scale: 0,
            rotation: -20,
            duration: 0.6,
            ease: 'back.out(2)',
          },
          '-=0.6'
        );

        /* text reveal */
        tl.from(
          item.querySelectorAll('.feature-title, .feature-desc'),
          {
            y: 15,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '-=0.4'
        );
      });

      /* hover tilt */
      gsap.utils.toArray('.feature-item').forEach((item) => {
        item.addEventListener('mousemove', (e) => {
          const rect = item.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(item, {
            rotateY: x * 10,
            rotateX: -y * 10,
            transformPerspective: 800,
            duration: 0.4,
            ease: 'power2.out',
          });
        });
        item.addEventListener('mouseleave', () => {
          gsap.to(item, {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.7,
            ease: 'elastic.out(1, 0.5)',
          });
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="rh-section features" ref={root}>
      <div className="rh-container">
        <div className="features__head">
          <span className="rh-eyebrow">Why choose us</span>
          <h2 className="rh-heading features__title">
            Built different. <span className="rh-gradient-text">Delivered better.</span>
          </h2>
        </div>

        <div className="features__grid">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={`${f.title}-${i}`} className="feature-item">
                <div className="feature-icon">
                  <Icon />
                </div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-glow" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
