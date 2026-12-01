import React, { useCallback } from 'react';
import Header from '../components/Header';
import ScrollProgress from '../components/ScrollProgress';
import Hero from '../components/Hero';
import Architecture from '../components/Architecture';
import Expertise from '../components/Expertise';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Footer from '../components/Footer';

const Portfolio = () => {
  const handlePointerMove = useCallback((e) => {
    const target = e.target instanceof Element ? e.target : null;
    const card = target ? target.closest('.ios-specular') : null;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div className="portfolio-container" onPointerMove={handlePointerMove}>
      <ScrollProgress />
      <Header />
      <Hero />
      <Architecture />
      <Expertise />
      <Experience />
      <Projects />
      <Footer />
    </div>
  );
};

export default Portfolio;
