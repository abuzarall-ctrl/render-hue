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
      gsap.from('.features__head', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.features__head',
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
      });

      gsap.utils.toArray('.feature-item').forEach((item, i) => {
        gsap.from(item, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play reverse play reverse',
          },
          delay: (i % 3) * 0.08,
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}