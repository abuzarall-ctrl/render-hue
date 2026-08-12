import { useEffect } from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import HueScanner from './HueScanner';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <HueScanner />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
