import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, DollarSign, Gamepad2, Star } from 'lucide-react';
import { AnimatedCounter } from '@/components/AnimatedCounter';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    id: 1,
    value: 1000,
    suffix: '+',
    label: 'Active Players',
    icon: Users,
  },
  {
    id: 2,
    value: 500,
    suffix: 'K+',
    prefix: '$',
    label: 'Total Payouts',
    icon: DollarSign,
  },
  {
    id: 3,
    value: 50,
    suffix: '+',
    label: 'Games Available',
    icon: Gamepad2,
  },
  {
    id: 4,
    value: 4.9,
    suffix: '/5',
    label: 'Player Rating',
    icon: Star,
    decimals: 1,
  },
];

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Stats cards animation
      const statCards = statsRef.current?.children;
      if (statCards) {
        gsap.fromTo(
          statCards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-buffalo-black via-buffalo-dark-red/10 to-buffalo-black" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-buffalo-gold/5 rounded-full blur-3xl" />

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="font-body text-buffalo-gold text-sm uppercase tracking-wider mb-4">
            Trusted by Thousands
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white">
            JOIN THE <span className="text-gradient-gold">ELITE</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="group relative text-center p-6 md:p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 transition-all duration-500 hover:border-buffalo-gold/30"
              >
                {/* Icon */}
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-buffalo-gold/10 flex items-center justify-center transition-all duration-300 group-hover:bg-buffalo-gold/20 group-hover:scale-110">
                  <Icon size={24} className="text-buffalo-gold" />
                </div>

                {/* Counter */}
                <div className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-2 text-shadow-gold">
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                    decimals={stat.decimals || 0}
                    duration={2000}
                  />
                </div>

                {/* Label */}
                <p className="font-body text-sm md:text-base text-white/60">
                  {stat.label}
                </p>

                {/* Glow effect */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Trust message */}
        <div className="mt-12 text-center">
          <p className="font-body text-white/50 text-sm md:text-base">
            Join thousands of elite players winning daily
          </p>
        </div>
      </div>
    </section>
  );
}
