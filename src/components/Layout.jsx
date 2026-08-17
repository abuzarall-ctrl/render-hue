import { useLayoutEffect } from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import { useLenis } from '../lib/SmoothScroll';
import Navbar from './Navbar';
import Footer from './Footer';
import HueScanner from './HueScanner';
import WhatsAppButton from './WhatsAppButton';

export default function Layout() {
  const { pathname } = useLocation();
  const lenisRef = useLenis();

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

  return (
    <>
      <HueScanner />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
