import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Gamepad2, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const platforms = [
  {
    id: 1,
    name: 'GAME VAULT',
    description: 'The ultimate gaming experience',
    games: '500+ games',
    image: '/images/game-vault.png',
    featured: true,
  },
  {
    id: 2,
    name: 'JUWA',
    description: 'Fast-paced action',
    games: 'Popular slots',
    image: '/images/juwa.png',
    featured: false,
  },
  {
    id: 3,
    name: 'ORION STARS',
    description: 'Out of this world wins',
    games: 'Fish games & slots',
    image: '/images/orion-stars.png',
    featured: false,
  },
  {
    id: 4,
    name: 'FIRE KIRIN',
    description: 'Fiery jackpots',
    games: 'Arcade style',
    image: '/images/fire-kirin.png',
    featured: false,
  },
  {
    id: 5,
    name: 'VLINK',
    description: 'Seamless gameplay',
    games: 'Instant access',
    image: '/images/vlink.png',
    featured: false,
  },
  {
    id: 6,
    name: 'ULUCKY',
    description: 'Your lucky charm',
    games: 'Daily bonuses',
    image: '/images/ulucky.png',
    featured: false,
  },
];

export function GamePlatforms() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title typewriter effect simulation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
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
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: 0.3,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Platform cards orbit entrance
      const cards = gridRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { scale: 0.5, opacity: 0, rotation: -10 },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 0.6,
            stagger: {
              each: 0.1,
              from: 'center',
            },
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: gridRef.current,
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
      id="games"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-buffalo-black via-buffalo-black to-buffalo-red/20" />
      
      {/* Decorative grid pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212, 175, 55, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 175, 55, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Gamepad2 className="text-buffalo-gold" size={24} />
            <span className="font-body text-sm text-buffalo-gold uppercase tracking-wider">
              Premium Selection
            </span>
          </div>
          <h2
            ref={titleRef}
            className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-4"
          >
            PREMIUM <span className="text-gradient-gold">GAME PLATFORMS</span>
          </h2>
          <p
            ref={subtitleRef}
            className="font-body text-lg text-white/60 max-w-xl mx-auto"
          >
            Choose from the best sweepstakes games
          </p>
        </div>

        {/* Platforms Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8"
        >
          {platforms.map((platform) => (
            <div
              key={platform.id}
              className={`group relative ${
                platform.featured ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <div
                className={`relative h-full rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/5 to-transparent transition-all duration-500 hover:border-buffalo-gold/50 hover:shadow-gold ${
                  platform.featured ? 'p-6 md:p-8' : 'p-4 md:p-6'
                }`}
              >
                {/* Featured badge */}
                {platform.featured && (
                  <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-buffalo-gold/20 border border-buffalo-gold/30">
                    <Sparkles size={14} className="text-buffalo-gold" />
                    <span className="font-body text-xs text-buffalo-gold">Featured</span>
                  </div>
                )}

                {/* Platform Image */}
                <div
                  className={`relative mx-auto mb-4 transition-transform duration-500 group-hover:scale-110 ${
                    platform.featured ? 'w-32 h-32 md:w-48 md:h-48' : 'w-20 h-20 md:w-28 md:h-28'
                  }`}
                >
                  <img
                    src={platform.image}
                    alt={platform.name}
                    className="w-full h-full object-contain"
                  />
                  {/* Glow effect */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: 'radial-gradient(circle, rgba(212, 175, 55, 0.3) 0%, transparent 70%)',
                      filter: 'blur(20px)',
                    }}
                  />
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3
                    className={`font-display font-bold text-white mb-1 ${
                      platform.featured ? 'text-xl md:text-2xl' : 'text-sm md:text-lg'
                    }`}
                  >
                    {platform.name}
                  </h3>
                  <p
                    className={`font-body text-white/60 mb-1 ${
                      platform.featured ? 'text-sm md:text-base' : 'text-xs md:text-sm'
                    }`}
                  >
                    {platform.description}
                  </p>
                  <p
                    className={`font-body text-buffalo-gold ${
                      platform.featured ? 'text-sm' : 'text-xs'
                    }`}
                  >
                    {platform.games}
                  </p>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-buffalo-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Outer glow on hover */}
              <div
                className="absolute -inset-2 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                style={{
                  background: 'radial-gradient(circle, rgba(212, 175, 55, 0.2) 0%, transparent 70%)',
                  filter: 'blur(20px)',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
