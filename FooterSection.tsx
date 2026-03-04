import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Games', href: '#games' },
  { label: 'Promotions', href: '#promotions' },
  { label: 'Support', href: '#support' },
];

const supportLinks = [
  { label: '24/7 Live Chat', href: '#support' },
  { label: 'FAQ', href: '#support' },
  { label: 'Contact Us', href: '#support' },
  { label: 'Terms & Conditions', href: '#' },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: MessageCircle, href: '#', label: 'Telegram' },
];

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const copyrightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo fade + glow
      gsap.fromTo(
        logoRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
        }
      );

      // Columns slide up
      const columns = columnsRef.current?.children;
      if (columns) {
        gsap.fromTo(
          columns,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: columnsRef.current,
              start: 'top 90%',
            },
          }
        );
      }

      // Social icons pop
      const socials = socialsRef.current?.children;
      if (socials) {
        gsap.fromTo(
          socials,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: socialsRef.current,
              start: 'top 95%',
            },
          }
        );
      }

      // Copyright fade
      gsap.fromTo(
        copyrightRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.5,
          delay: 0.5,
          ease: 'smooth',
          scrollTrigger: {
            trigger: copyrightRef.current,
            start: 'top 100%',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    if (href === '#') return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative pt-20 pb-8 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-buffalo-black to-buffalo-red/10" />
      
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-buffalo-gold/30 to-transparent" />

      <div className="relative z-10 section-padding">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16 mb-16">
          {/* Logo & Tagline */}
          <div ref={logoRef} className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/buffalo-logo.png"
                alt="Red Buffalo Sweeps"
                className="w-12 h-12 object-contain"
              />
              <span className="font-display font-bold text-xl text-white">
                RED BUFFALO
              </span>
            </div>
            <p className="font-accent text-buffalo-gold mb-4">
              Where the Elite Step In
            </p>
            <p className="font-body text-sm text-white/50">
              Premium sweepstakes gaming with fast payouts and 24/7 support.
            </p>
          </div>

          {/* Columns */}
          <div ref={columnsRef} className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Quick Links */}
            <div>
              <h4 className="font-display font-bold text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="font-body text-sm text-white/60 hover:text-buffalo-gold transition-colors duration-300 inline-flex items-center gap-1 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-buffalo-gold transition-all duration-300" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-display font-bold text-white mb-4">
                Support
              </h4>
              <ul className="space-y-3">
                {supportLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="font-body text-sm text-white/60 hover:text-buffalo-gold transition-colors duration-300 inline-flex items-center gap-1 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-buffalo-gold transition-all duration-300" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="font-display font-bold text-white mb-4">
                Connect
              </h4>
              <div ref={socialsRef} className="flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-buffalo-gold hover:border-buffalo-gold/30 hover:bg-buffalo-gold/10 transition-all duration-300 hover:scale-110"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          ref={copyrightRef}
          className="pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-sm text-white/40">
              © 2025 Red Buffalo Sweeps. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="font-body text-sm text-white/40 hover:text-buffalo-gold transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="font-body text-sm text-white/40 hover:text-buffalo-gold transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
