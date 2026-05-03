"use client";

import { useState } from 'react';
import Hero from '@/components/Hero/Hero';
import About from '@/components/About/About';
import Skills from '@/components/Skills/Skills';
import Projects from '@/components/Projects/Projects';
import ArtGallery from '@/components/ArtGallery/ArtGallery';
import Testimonials from '@/components/Testimonials/Testimonials';
import Footer from '@/components/Footer/Footer';
import CinematicLoader from '@/components/Loader/CinematicLoader';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <main className="container">
      <CinematicLoader onComplete={() => setIsLoaded(true)} />
      
      {/* We keep the components mounted but maybe opacity 0 until loaded if we want, 
          or just rely on the Loader overlaying them. The Loader overlaps everything with zIndex 10000. */}
      <div style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 1.8s ease' }}>
        <Hero isLoaded={isLoaded} />
        <About />
        <Skills />
        <Projects />
        <ArtGallery />
        <Testimonials />
        <Footer />
      </div>
    </main>
  );
}
