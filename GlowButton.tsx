import React from 'react';
import { cn } from '@/lib/utils';

interface GlowButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
}

export function GlowButton({
  children,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  href,
  target,
  rel,
}: GlowButtonProps) {
  const baseStyles = cn(
    'relative overflow-hidden font-display font-bold uppercase tracking-wider',
    'transition-all duration-300',
    'flex items-center justify-center gap-2',
    variant === 'primary' && [
      'bg-gradient-gold text-buffalo-black',
      'hover:shadow-gold-lg hover:-translate-y-0.5',
      'active:translate-y-0 active:scale-[0.98]',
    ],
    variant === 'secondary' && [
      'bg-transparent border-2 border-buffalo-gold text-buffalo-gold',
      'hover:bg-buffalo-gold hover:text-buffalo-black',
      'hover:-translate-y-0.5',
    ],
    size === 'sm' && 'px-6 py-2 text-xs rounded-md',
    size === 'md' && 'px-8 py-4 text-sm rounded-lg',
    size === 'lg' && 'px-12 py-5 text-base rounded-xl',
    className
  );

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-gradient-to-r from-buffalo-gold via-yellow-300 to-buffalo-gold opacity-0 hover:opacity-100 transition-opacity duration-300" />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={baseStyles} onClick={onClick} target={target} rel={rel}>
        {content}
      </a>
    );
  }

  return (
    <button className={baseStyles} onClick={onClick}>
      {content}
    </button>
  );
}
