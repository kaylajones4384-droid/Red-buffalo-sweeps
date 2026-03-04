import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Gift, Percent, RefreshCw, Users, Check } from 'lucide-react';
import { GlowButton } from '@/components/GlowButton';

gsap.registerPlugin(ScrollTrigger);

const promotions = [
  {
    id: 1,
    title: '$5 FREEPLAY',
    subtitle: 'Start playing instantly',
    description: 'No deposit required',
    icon: Gift,
    cta: 'CLAIM NOW',
    highlight: true,
  },
  {
    id: 2,
    title: '50% SIGN-UP',
    subtitle: 'Get half back on first deposit',
    description: 'Maximum bonus: $500',
    icon: Percent,
    cta: 'SIGN UP',
    highlight: false,
  },
  {
    id: 3,
    title: '30% RELOAD',
    subtitle: 'Every deposit gets rewarded',
    description: 'Available weekly',
    icon: RefreshCw,
    cta: 'RELOAD NOW',
    highlight: false,
  },
  {
    id: 4,
    title: '100% REFERRAL',
    subtitle: 'Bring friends, earn big',
    description: 'Unlimited referrals',
    icon: Users,
    cta: 'REFER FRIENDS',
    highlight: false,
  },
];

export function Promotions() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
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

      // Subtitle animation
      gsap.fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'smooth',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      // Cards 3D flip animation
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { rotateY: -90, opacity: 0 },
          {
            rotateY: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="promotions"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-buffalo-black via-buffalo-red/30 to-buffalo-black" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-buffalo-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-buffalo-dark-red/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            ref={titleRef}
            className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-4"
          >
            EXCLUSIVE <span className="text-gradient-gold">PROMOTIONS</span>
          </h2>
          <p
            ref={subtitleRef}
            className="font-body text-lg text-white/60 max-w-xl mx-auto"
          >
            Boost your gameplay with our elite bonuses
          </p>
        </div>

        {/* Promotion Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000"
        >
          {promotions.map((promo) => {
            const Icon = promo.icon;
            return (
              <div
                key={promo.id}
                className={`group relative preserve-3d ${
                  promo.highlight ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div
                  className={`relative h-full p-6 lg:p-8 rounded-2xl border transition-all duration-500 ${
                    promo.highlight
                      ? 'bg-gradient-to-br from-buffalo-gold/20 to-buffalo-gold/5 border-buffalo-gold/50'
                      : 'bg-gradient-to-br from-white/5 to-white/[0.02] border-white/10 hover:border-buffalo-gold/30'
                  }`}
                  style={{
                    transformStyle: 'preserve-3d',
                    boxShadow: promo.highlight
                      ? '0 0 40px rgba(212, 175, 55, 0.2)'
                      : '0 10px 40px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  {/* Floating animation */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
                    }}
                  />

                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                      promo.highlight
                        ? 'bg-buffalo-gold text-buffalo-black'
                        : 'bg-buffalo-gold/10 text-buffalo-gold'
                    }`}
                  >
                    <Icon size={28} />
                  </div>

                  {/* Content */}
                  <h3 className="font-display font-bold text-2xl lg:text-3xl text-white mb-2">
                    {promo.title}
                  </h3>
                  <p className="font-body text-buffalo-gold mb-2">{promo.subtitle}</p>
                  <p className="font-body text-sm text-white/50 mb-6">{promo.description}</p>

                  {/* Features */}
                  <div className="flex items-center gap-2 mb-6">
                    <Check size={16} className="text-green-500" />
                    <span className="font-body text-sm text-white/70">Instant credit</span>
                  </div>

                  {/* CTA */}
                  <GlowButton
                    variant={promo.highlight ? 'primary' : 'secondary'}
                    size="sm"
                    className="w-full"
                    href="https://www.facebook.com/share/1KDExLmaCV/?mibextid=wwXIfr"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {promo.cta}
                  </GlowButton>
                </div>

                {/* Hover glow effect */}
                <div
                  className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                  style={{
                    background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.3), transparent)',
                    filter: 'blur(20px)',
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
