// src/components/HeroSlideshow.jsx
import { useState, useEffect } from "react";
import {
  UIUXMockup,
  GraphicDesignMockup,
  SaasMockup,
  AIAutomationMockup,
} from "./DashboardMockups";
import "./HeroSlideshow.css";

const slides = [UIUXMockup, GraphicDesignMockup, SaasMockup, AIAutomationMockup];

export default function HeroSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const displayTime = 2500;
    const fadeTime = 800;

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, displayTime);

    const nextTimer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
      setVisible(true);
    }, displayTime + fadeTime);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(nextTimer);
    };
  }, [currentIndex]);

  const CurrentSlide = slides[currentIndex];

  return (
    <div className="hero-slideshow">
      <div className={visible ? "fade-in" : "fade-out"}>
        <CurrentSlide />
      </div>
    </div>
  );
}
