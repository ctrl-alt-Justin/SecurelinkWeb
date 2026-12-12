import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HardwareExperience } from './components/hardware/HardwareExperience';
import { PerformanceLedger } from './components/PerformanceLedger';
import { SeverityShowcase } from './components/SeverityShowcase';
import { PrivacySection } from './components/PrivacySection';
import { OnboardingWalkthrough } from './components/OnboardingWalkthrough';
import { DownloadCenter } from './components/DownloadCenter';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F5F5F7]">
      <Navbar />

      <main>
        <HardwareExperience />
        <PerformanceLedger />
        <SeverityShowcase />

        {/* Editorial Light-Mode Contrast Flip (#F3F2EE warm architectural stone) */}
        <div data-theme="light" className="bg-[#F3F2EE] text-[#0B0C0E]">
          <PrivacySection />
          <OnboardingWalkthrough />
          <DownloadCenter />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
