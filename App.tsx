import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/sections/Hero';
import { Promotions } from '@/sections/Promotions';
import { GamePlatforms } from '@/sections/GamePlatforms';
import { PaymentMethods } from '@/sections/PaymentMethods';
import { Stats } from '@/sections/Stats';
import { HowItWorks } from '@/sections/HowItWorks';
import { Testimonials } from '@/sections/Testimonials';
import { CTA } from '@/sections/CTA';
import { FooterSection } from '@/sections/FooterSection';
import { useScrollProgress } from '@/hooks/useScrollProgress';

gsap.registerPlugin(ScrollTrigger);

function ScrollProgressBar() {
  const progress = useScrollProgress();
  
  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-[60] bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-buffalo-gold to-buffalo-coral transition-all duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function App() {
  useEffect(() => {
    // Initialize GSAP defaults
    gsap.defaults({
      ease: 'expo.out',
      duration: 0.8,
    });

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    // Handle resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-buffalo-black text-white overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <ScrollProgressBar />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        <Hero />
        <Promotions />
        <GamePlatforms />
        <PaymentMethods />
        <Stats />
        <HowItWorks />
        <Testimonials />
        <CTA />
      </main>
      
      {/* Footer */}
      <FooterSection />
    </div>
  );
}

export default App;
