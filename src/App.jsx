import { useCallback, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { SmoothScrollProvider } from './lib/SmoothScroll';
import Layout from './components/Layout';
import Preloader from './components/Preloader';

import Home from './pages/Home';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';

import './styles/tokens.css';
import './components/Navbar.css';
import './components/Footer.css';
import './components/HueScanner.css';
import './components/WhatsAppButton.css';
import './components/Preloader.css';
import './pages/Services.css';
import './pages/Portfolio.css';
import './pages/About.css';
import './pages/Contact.css';
import './pages/Login.css';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const finishLoading = useCallback(() => setIsLoading(false), []);

  return (
    <SmoothScrollProvider>
      {isLoading && <Preloader onComplete={finishLoading} />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </SmoothScrollProvider>
  );
}
