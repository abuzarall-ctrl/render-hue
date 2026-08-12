import Hero from '../components/home/Hero';
import ServicesPreview from '../components/home/ServicesPreview';
import Process from '../components/home/Process';
import Features from '../components/home/Features';
import PortfolioPreview from '../components/home/PortfolioPreview';
import Testimonials from '../components/home/Testimonials';
import CTA from '../components/home/CTA';

import '../components/home/Hero.css';
import '../components/home/ServicesPreview.css';
import '../components/home/Process.css';
import '../components/home/Features.css';
import '../components/home/PortfolioPreview.css';
import '../components/home/Testimonials.css';
import '../components/home/CTA.css';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <Features />
      <Process />
      <PortfolioPreview />
      <Testimonials />
      <CTA />
    </>
  );
}
