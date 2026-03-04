import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    quote: "Best sweepstakes platform I've ever used!",
    content: "Fast payouts, amazing games, and the bonuses are incredible. Red Buffalo Sweeps is the real deal.",
    rating: 5,
    author: 'John D.',
    avatar: 'JD',
  },
  {
    id: 2,
    quote: "Won $2,000 on my first day!",
    content: "The $5 freeplay got me started, and I hit a jackpot on Fire Kirin. Cashed out to Cash App in minutes.",
    rating: 5,
    author: 'Sarah M.',
    avatar: 'SM',
  },
  {
    id: 3,
    quote: "24/7 support actually works!",
    content: "Had a question at 2 AM and got help instantly. These guys know how to treat players right.",
    rating: 5,
    author: 'Mike T.',
    avatar: 'MT',
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Carousel entrance
      gsap.fromTo(
        carouselRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: carouselRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-buffalo-black via-buffalo-dark-red/5 to-buffalo-black" />
      
      {/* Decorative quote */}
      <div className="absolute top-20 left-10 text-buffalo-gold/5">
        <Quote size={200} />
      </div>
      <div className="absolute bottom-20 right-10 text-buffalo-gold/5 rotate-180">
        <Quote size={200} />
      </div>

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            ref={titleRef}
            className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-4"
          >
            WHAT <span className="text-gradient-gold">PLAYERS</span> SAY
          </h2>
        </div>

        {/* Testimonials Carousel */}
        <div ref={carouselRef} className="relative max-w-4xl mx-auto">
          {/* Main Card */}
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 backdrop-blur-sm">
                    {/* Quote icon */}
                    <div className="absolute -top-4 left-8 w-8 h-8 rounded-full bg-buffalo-gold flex items-center justify-center">
                      <Quote size={16} className="text-buffalo-black" />
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 mb-6">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          size={20}
                          className="text-buffalo-gold fill-buffalo-gold"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <h3 className="font-display font-bold text-xl md:text-2xl text-white mb-4">
                      &ldquo;{testimonial.quote}&rdquo;
                    </h3>

                    {/* Content */}
                    <p className="font-body text-white/60 mb-8">
                      {testimonial.content}
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-buffalo-gold to-buffalo-gold-dark flex items-center justify-center">
                        <span className="font-display font-bold text-buffalo-black">
                          {testimonial.avatar}
                        </span>
                      </div>
                      <div>
                        <p className="font-body font-medium text-white">
                          {testimonial.author}
                        </p>
                        <p className="font-body text-sm text-white/50">
                          Verified Player
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goToPrev}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-buffalo-gold hover:border-buffalo-gold/30 transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'bg-buffalo-gold w-8'
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-buffalo-gold hover:border-buffalo-gold/30 transition-all duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
