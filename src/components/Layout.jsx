import { useLayoutEffect, useRef, useEffect } from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import gsap from 'gsap';
import { useLenis } from '../lib/SmoothScroll';
import Navbar from './Navbar';
import Footer from './Footer';
import HueScanner from './HueScanner';
import WhatsAppButton from './WhatsAppButton';

export default function Layout() {
  const { pathname } = useLocation();
  const lenisRef = useLenis();
  const mainRef = useRef(null);

  useLayoutEffect(() => {
    const resetScroll = () => {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo(0, 0);
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    };

    resetScroll();
    const frameId = window.requestAnimationFrame(resetScroll);

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname, lenisRef]);

  /* page enter animation */
  useEffect(() => {
    if (!mainRef.current) return;

    gsap.fromTo(
      mainRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.1 }
    );
  }, [pathname]);

  return (
    <>
      <HueScanner />
      <Navbar />
      <main ref={mainRef}>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
