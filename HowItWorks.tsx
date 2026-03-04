import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UserPlus, Gift, Gamepad2, Wallet } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: 'SIGN UP',
    description: 'Create your account in 30 seconds',
    icon: UserPlus,
  },
  {
    id: 2,
    title: 'CLAIM BONUS',
    description: 'Get your $5 freeplay instantly',
    icon: Gift,
  },
  {
    id: 3,
    title: 'PLAY GAMES',
    description: 'Choose from 500+ premium games',
    icon: Gamepad2,
  },
  {
    id: 4,
    title: 'CASH OUT',
    description: 'Fast payouts to your preferred method',
    icon: Wallet,
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: -30, opacity: 0 },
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

      // Timeline line draw animation
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
          },
        }
      );

      // Steps pop in animation
      const steps = timelineRef.current?.querySelectorAll('.step-card');
      if (steps) {
        gsap.fromTo(
          steps,
          { scale: 0, rotation: -10, opacity: 0 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.2,
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 75%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="support"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-buffalo-black via-buffalo-red/10 to-buffalo-black" />

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            ref={titleRef}
            className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-4"
          >
            GET STARTED IN <span className="text-gradient-gold">MINUTES</span>
          </h2>
          <p className="font-body text-lg text-white/60 max-w-xl mx-auto">
            Four simple steps to start winning
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative max-w-5xl mx-auto">
          {/* Timeline Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1">
            <div className="absolute inset-0 bg-white/10 rounded-full" />
            <div
              ref={lineRef}
              className="absolute inset-0 bg-gradient-to-r from-buffalo-gold via-buffalo-gold to-buffalo-gold/50 rounded-full origin-left"
              style={{
                boxShadow: '0 0 20px rgba(212, 175, 55, 0.5)',
              }}
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.id}
                  className="step-card group relative"
                >
                  {/* Step Number - Desktop */}
                  <div className="hidden lg:flex absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-buffalo-black border-2 border-buffalo-gold items-center justify-center z-10">
                    <span className="font-display font-bold text-sm text-buffalo-gold">
                      {step.id}
                    </span>
                  </div>

                  {/* Card */}
                  <div className="relative h-full p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 transition-all duration-500 hover:border-buffalo-gold/30 group-hover:shadow-gold">
                    {/* Step Number - Mobile */}
                    <div className="lg:hidden w-10 h-10 rounded-full bg-buffalo-gold/10 border border-buffalo-gold/30 flex items-center justify-center mb-4">
                      <span className="font-display font-bold text-buffalo-gold">
                        {step.id}
                      </span>
                    </div>

                    {/* Icon */}
                    <div className="w-14 h-14 rounded-xl bg-buffalo-gold/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-buffalo-gold/20 group-hover:scale-110">
                      <Icon size={28} className="text-buffalo-gold" />
                    </div>

                    {/* Content */}
                    <h3 className="font-display font-bold text-xl text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="font-body text-sm text-white/60">
                      {step.description}
                    </p>

                    {/* Arrow - except last */}
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                        <div className="w-8 h-8 rounded-full bg-buffalo-gold/20 flex items-center justify-center">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="text-buffalo-gold"
                          >
                            <path
                              d="M6 4L10 8L6 12"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>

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
        </div>
      </div>
    </section>
  );
}
