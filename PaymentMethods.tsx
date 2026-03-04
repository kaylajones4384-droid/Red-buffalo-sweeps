import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Wallet, 
  CreditCard, 
  Bitcoin, 
  CircleDollarSign,
  Landmark,
  ArrowRightLeft,
  Shield,
  Clock,
  Zap,
  Lock
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const paymentMethods = [
  { name: 'Cash App', icon: Wallet, color: '#00C244' },
  { name: 'Chime', icon: Landmark, color: '#24C1E0' },
  { name: 'Bitcoin', icon: Bitcoin, color: '#F7931A' },
  { name: 'Ethereum', icon: CircleDollarSign, color: '#627EEA' },
  { name: 'USDT', icon: CircleDollarSign, color: '#26A17B' },
  { name: 'Credit Card', icon: CreditCard, color: '#EB001B' },
];

const trustBadges = [
  { icon: Zap, label: 'Instant Deposits' },
  { icon: ArrowRightLeft, label: 'Fast Withdrawals' },
  { icon: Lock, label: 'Secure Transactions' },
  { icon: Clock, label: '24/7 Processing' },
];

export function PaymentMethods() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title slide + glow
      gsap.fromTo(
        titleRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Subtitle fade
      gsap.fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          delay: 0.2,
          ease: 'smooth',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Marquee entrance
      gsap.fromTo(
        marqueeRef.current,
        { x: '100%', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: marqueeRef.current,
            start: 'top 90%',
          },
        }
      );

      // Badges stagger
      const badges = badgesRef.current?.children;
      if (badges) {
        gsap.fromTo(
          badges,
          { scale: 0, rotation: -5, opacity: 0 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.1,
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: badgesRef.current,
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
      id="payments"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-buffalo-red/20 via-buffalo-black to-buffalo-black" />

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2
            ref={titleRef}
            className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-4"
          >
            FAST & <span className="text-gradient-gold">SECURE</span> PAYMENTS
          </h2>
          <p
            ref={subtitleRef}
            className="font-body text-lg text-white/60 max-w-xl mx-auto"
          >
            Multiple options for instant deposits and withdrawals
          </p>
        </div>

        {/* Payment Methods Marquee */}
        <div className="relative mb-16 overflow-hidden">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-buffalo-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-buffalo-black to-transparent z-10 pointer-events-none" />

          <div
            ref={marqueeRef}
            className="flex animate-marquee hover:[animation-play-state:paused]"
          >
            {[...paymentMethods, ...paymentMethods].map((method, idx) => {
              const Icon = method.icon;
              return (
                <div
                  key={`${method.name}-${idx}`}
                  className="group flex-shrink-0 mx-4 md:mx-8"
                >
                  <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 transition-all duration-300 hover:border-buffalo-gold/50 hover:shadow-gold hover:scale-110">
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center transition-all duration-300"
                      style={{ backgroundColor: `${method.color}20` }}
                    >
                      <Icon
                        size={32}
                        style={{ color: method.color }}
                        className="transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <span className="font-body text-sm text-white/80 whitespace-nowrap">
                      {method.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trust Badges */}
        <div
          ref={badgesRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {trustBadges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.label}
                className="group flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 transition-all duration-300 hover:border-buffalo-gold/30 hover:bg-white/10"
              >
                <div className="w-10 h-10 rounded-lg bg-buffalo-gold/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-buffalo-gold" />
                </div>
                <span className="font-body text-sm text-white/80">{badge.label}</span>
              </div>
            );
          })}
        </div>

        {/* Security Note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-500/10 border border-green-500/30">
            <Shield size={18} className="text-green-500" />
            <span className="font-body text-sm text-green-400">
              Bank-level encryption for all transactions
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
