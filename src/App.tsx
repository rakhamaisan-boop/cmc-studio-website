import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import PreVisualization from './components/PreVisualization';
import Process from './components/Process';
import Packages from './components/Packages';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [, setIntroDone] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleSelectAndScroll = useCallback((choice: string) => {
    setSelectedService(choice);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white">
        <LoadingScreen onComplete={handleIntroComplete} />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services onSelectService={handleSelectAndScroll} />
          <Portfolio />
          <PreVisualization />
          <Process />
          <Packages onSelectPackage={handleSelectAndScroll} />
          <CTA />
          <Contact preselectedService={selectedService} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
