import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { GlowButton } from './GlowButton';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Games', href: '#games' },
  { label: 'Promotions', href: '#promotions' },
  { label: 'Support', href: '#support' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show/hide based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      // Add background when scrolled
      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled && 'glass border-b border-buffalo-gold/20',
          !isVisible && '-translate-y-full'
        )}
      >
        <div className="section-padding">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a 
              href="#hero" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#hero'); }}
              className="flex items-center gap-3"
            >
              <img 
                src="/images/buffalo-logo.png" 
                alt="Red Buffalo Sweeps" 
                className="w-10 h-10 lg:w-12 lg:h-12 object-contain"
              />
              <span className="font-display font-bold text-lg lg:text-xl text-white hidden sm:block">
                RED BUFFALO
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className="relative font-body text-sm text-white/80 hover:text-buffalo-gold transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-buffalo-gold transition-all duration-300 group-hover:w-full group-hover:left-0" />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <GlowButton 
                size="sm" 
                href="https://www.facebook.com/share/1KDExLmaCV/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
              >
                PLAY NOW
              </GlowButton>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden transition-all duration-500',
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        )}
      >
        <div className="absolute inset-0 bg-buffalo-black/95 backdrop-blur-lg" />
        <div className="relative flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
              className="font-display text-2xl text-white hover:text-buffalo-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
          <GlowButton 
            href="https://www.facebook.com/share/1KDExLmaCV/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
          >
            PLAY NOW
          </GlowButton>
        </div>
      </div>
    </>
  );
}
