import { Routes, Route } from 'react-router-dom';
import { SmoothScrollProvider } from './lib/SmoothScroll';
import Layout from './components/Layout';

import Home from './pages/Home';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';

import './styles/tokens.css';
import './components/Navbar.css';
import './components/Footer.css';
import './components/HueScanner.css';
import './pages/Services.css';
import './pages/Portfolio.css';
import './pages/About.css';
import './pages/Contact.css';

export default function App() {
  return (
    <SmoothScrollProvider>
      <Routes>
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
