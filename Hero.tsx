import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ParticleCanvas } from '@/components/ParticleCanvas';
import { GlowButton } from '@/components/GlowButton';
import { Clock, Zap, Shield } from 'lucide-react';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      // Logo entrance with 3D rotation
      tl.fromTo(
        logoRef.current,
        { rotateY: 180, scale: 0.5, opacity: 0 },
        { rotateY: 0, scale: 1, opacity: 1, duration: 1.2 },
        0.3
      );

      // Title character animation
      if (titleRef.current) {
        const chars = titleRef.current.textContent?.split('') || [];
        titleRef.current.innerHTML = chars
          .map((char) => `<span class="inline-block">${char === ' ' ? '&nbsp;' : char}</span>`)
          .join('');
        
        tl.fromTo(
          titleRef.current.querySelectorAll('span'),
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.03 },
          0.6
        );
      }

      // Subtitle slide in
      tl.fromTo(
        subtitleRef.current,
        { x: -50, opacity: 0, filter: 'blur(10px)' },
        { x: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6 },
        1
      );

      // Tagline letter spacing
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, letterSpacing: '20px' },
        { opacity: 1, letterSpacing: '4px', duration: 0.7 },
        1.2
      );

      // CTA buttons
      tl.fromTo(
        ctaRef.current?.children || [],
        { y: 30, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1 },
        1.4
      );

      // Trust indicators
      tl.fromTo(
        trustRef.current?.children || [],
        { scale: 0, rotation: -10, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'elastic.out(1, 0.5)' },
        1.6
      );

      // Continuous logo float animation
      gsap.to(logoRef.current, {
        y: -15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Logo glow pulse
      gsap.to(logoRef.current, {
        filter: 'drop-shadow(0 0 30px rgba(212, 175, 55, 0.8))',
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-buffalo-black via-buffalo-red to-buffalo-black" />
      
      {/* Particle canvas */}
      <ParticleCanvas />
      
      {/* Radial glow overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(139, 0, 0, 0.2) 50%, rgba(10, 10, 10, 0.8) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center section-padding pt-24 pb-16">
        {/* Logo */}
        <div className="perspective-1000 mb-8">
          <img
            ref={logoRef}
            src="/images/buffalo-logo.png"
            alt="Red Buffalo Sweeps"
            className="w-32 h-32 md:w-48 md:h-48 lg:w-56 lg:h-56 mx-auto object-contain preserve-3d"
            style={{ filter: 'drop-shadow(0 0 20px rgba(212, 175, 55, 0.5))' }}
          />
        </div>

        {/* Main Title */}
        <h1
          ref={titleRef}
          className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white mb-4 tracking-wide"
        >
          RED BUFFALO SWEEPS
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-accent text-xl sm:text-2xl md:text-3xl text-buffalo-gold mb-6"
        >
          Where the Elite Step In
        </p>

        {/* Tagline */}
        <div
          ref={taglineRef}
          className="font-body text-sm sm:text-base md:text-lg text-white/70 tracking-[4px] mb-10"
        >
          PLAY • WIN • CASH OUT
        </div>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <GlowButton 
            size="lg" 
            href="https://www.facebook.com/share/1KDExLmaCV/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
          >
            CLAIM $5 FREEPLAY
          </GlowButton>
          <GlowButton 
            variant="secondary" 
            size="lg" 
            href="https://www.facebook.com/share/1KDExLmaCV/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
          >
            GET STARTED
          </GlowButton>
        </div>

        {/* Trust Indicators */}
        <div ref={trustRef} className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          <div className="flex items-center gap-2 text-white/80">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
            </span>
            <Clock size={18} className="text-buffalo-gold" />
            <span className="font-body text-sm">24/7 SUPPORT</span>
          </div>
          <div className="flex items-center gap-2 text-white/80">
            <Zap size={18} className="text-buffalo-gold" />
            <span className="font-body text-sm">FAST PAYOUTS</span>
          </div>
          <div className="flex items-center gap-2 text-white/80">
            <Shield size={18} className="text-buffalo-gold" />
            <span className="font-body text-sm">TRUSTED PLATFORM</span>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-buffalo-black to-transparent pointer-events-none" />
    </section>
  );
}
