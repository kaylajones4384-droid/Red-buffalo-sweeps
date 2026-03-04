import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GlowButton } from '@/components/GlowButton';
import { Check, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  'No deposit required',
  'Instant access',
  'Fast payouts',
];

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Frame border draw animation
      gsap.fromTo(
        frameRef.current,
        { opacity: 0, scale: 1.1 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Headline split reveal
      gsap.fromTo(
        headlineRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Subheadline
      gsap.fromTo(
        subheadlineRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.2,
          ease: 'smooth',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // CTA button
      gsap.fromTo(
        ctaRef.current,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          delay: 0.4,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Benefits
      gsap.fromTo(
        benefitsRef.current?.children || [],
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          delay: 0.6,
          ease: 'smooth',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #8b0000 0%, #1a0a0a 50%, #0a0a0a 100%)',
            backgroundSize: '400% 400%',
            animation: 'gradientShift 10s ease infinite',
          }}
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-buffalo-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-buffalo-dark-red/20 rounded-full blur-3xl" />

      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <div className="relative z-10 section-padding">
        <div
          ref={frameRef}
          className="relative max-w-4xl mx-auto"
        >
          {/* Animated border frame */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-buffalo-gold via-buffalo-coral to-buffalo-gold opacity-50 blur-sm" />
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-buffalo-gold via-buffalo-coral to-buffalo-gold opacity-30 animate-spin-slow" />

          {/* Content */}
          <div className="relative p-8 md:p-12 lg:p-16 rounded-3xl bg-buffalo-black border border-white/10 text-center">
            {/* Sparkle decoration */}
            <div className="absolute top-6 right-6">
              <Sparkles className="text-buffalo-gold animate-pulse" size={24} />
            </div>

            {/* Headline */}
            <h2
              ref={headlineRef}
              className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6"
            >
              READY TO <span className="text-gradient-gold">WIN?</span>
            </h2>

            {/* Subheadline */}
            <p
              ref={subheadlineRef}
              className="font-body text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10"
            >
              Join the elite. Claim your $5 freeplay and start winning today.
            </p>

            {/* CTA Button */}
            <div ref={ctaRef} className="mb-8">
              <GlowButton 
                size="lg" 
                className="animate-glow-pulse"
                href="https://www.facebook.com/share/1KDExLmaCV/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
              >
                CLAIM $5 FREEPLAY NOW
              </GlowButton>
            </div>

            {/* Benefits */}
            <div
              ref={benefitsRef}
              className="flex flex-wrap items-center justify-center gap-4 md:gap-8"
            >
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-2 text-white/60"
                >
                  <Check size={16} className="text-green-500" />
                  <span className="font-body text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
