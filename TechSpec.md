# Red Buffalo Sweeps - Technical Specification

## Project Overview

**Stack**: React + TypeScript + Vite + Tailwind CSS + shadcn/ui
**Animation Libraries**: GSAP + ScrollTrigger, Three.js (hero particles)
**Build Output**: `/mnt/okcomputer/output/app/dist/`

---

## Component Inventory

### shadcn/ui Components (Pre-installed)
- Button (primary/secondary CTAs)
- Card (promotion cards, platform cards)
- Badge (trust indicators)
- Separator (dividers)
- Sheet (mobile navigation)

### Custom Components

| Component | Purpose | Location |
|-----------|---------|----------|
| `ParticleCanvas` | Hero gold dust particles | `src/components/ParticleCanvas.tsx` |
| `AnimatedCounter` | Stats number animation | `src/components/AnimatedCounter.tsx` |
| `GlowButton` | CTA buttons with glow effect | `src/components/GlowButton.tsx` |
| `PromotionCard` | 3D flip promotion cards | `src/components/PromotionCard.tsx` |
| `PlatformCard` | Game platform cards with hover | `src/components/PlatformCard.tsx` |
| `TestimonialCarousel` | 3D rotating testimonials | `src/components/TestimonialCarousel.tsx` |
| `PaymentMarquee` | Infinite scroll payment icons | `src/components/PaymentMarquee.tsx` |
| `TimelineStep` | How it works timeline | `src/components/TimelineStep.tsx` |
| `Navigation` | Fixed glassmorphism nav | `src/components/Navigation.tsx` |
| `Footer` | Site footer | `src/components/Footer.tsx` |

### Section Components

| Section | File | Key Features |
|---------|------|--------------|
| Hero | `src/sections/Hero.tsx` | Particle system, 3D logo, text animations |
| Promotions | `src/sections/Promotions.tsx` | 3D card carousel, flip animations |
| GamePlatforms | `src/sections/GamePlatforms.tsx` | Hexagonal grid, orbit animations |
| PaymentMethods | `src/sections/PaymentMethods.tsx` | Marquee scroll, trust badges |
| Stats | `src/sections/Stats.tsx` | Animated counters, 3D numbers |
| HowItWorks | `src/sections/HowItWorks.tsx` | Timeline with progress animation |
| Testimonials | `src/sections/Testimonials.tsx` | 3D carousel rotation |
| CTA | `src/sections/CTA.tsx` | Dramatic reveal, gradient animation |
| Footer | `src/sections/Footer.tsx` | Column animations, social links |

---

## Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Hero particle system | Three.js | Custom particle system with upward drift | High |
| Hero logo 3D rotate | CSS + GSAP | GSAP for entrance, CSS for hover | Medium |
| Hero text split reveal | GSAP SplitText | Character-by-character stagger | Medium |
| Hero parallax layers | GSAP ScrollTrigger | Multi-layer scroll speeds | Medium |
| Promotion card 3D flip | CSS transforms | rotateY with perspective | Medium |
| Promotion card hover lift | CSS transitions | translateY + box-shadow | Low |
| Platform hexagon grid | CSS Grid | Custom grid with offset rows | Medium |
| Platform orbit entrance | GSAP | rotate + radius animation | Medium |
| Payment marquee | CSS animation | Infinite horizontal scroll | Low |
| Stats counter | Custom hook | requestAnimationFrame counting | Medium |
| Timeline draw | GSAP + SVG | stroke-dashoffset animation | Medium |
| Testimonial 3D carousel | CSS + GSAP | rotateY with perspective | High |
| CTA gradient animation | CSS | Animated background gradient | Low |
| Navigation scroll behavior | GSAP ScrollTrigger | Show/hide on scroll direction | Medium |
| Button glow pulse | CSS animation | Box-shadow keyframes | Low |
| Card hover tilt | CSS :hover | rotateX/Y based on position | Low |
| Sparkle burst | CSS animation | Radial particle explosion | Medium |
| Star rating twinkle | CSS animation | Sequential opacity pulse | Low |

---

## Animation Library Choices

### GSAP + ScrollTrigger
**Used for:**
- Complex scroll-triggered animations
- Timeline sequences
- Text splitting and character animations
- Scroll pinning
- Parallax effects

**Rationale:** Industry-standard, excellent performance, precise control

### CSS Animations/Transitions
**Used for:**
- Hover states
- Continuous ambient animations
- Simple transitions
- Marquee scrolling

**Rationale:** Best performance, no JS overhead, GPU accelerated

### Three.js
**Used for:**
- Hero particle system only

**Rationale:** Required for performant 3D particles with many instances

### Intersection Observer (Native)
**Used for:**
- Triggering entrance animations
- Lazy loading

**Rationale:** Native API, no library needed, efficient

---

## Project File Structure

```
/mnt/okcomputer/output/app/
├── public/
│   ├── images/
│   │   ├── buffalo-logo.png
│   │   ├── game-vault.png
│   │   ├── juwa.png
│   │   ├── orion-stars.png
│   │   ├── fire-kirin.png
│   │   ├── vlink.png
│   │   └── ulucky.png
│   └── fonts/
├── src/
│   ├── components/
│   │   ├── ParticleCanvas.tsx
│   │   ├── AnimatedCounter.tsx
│   │   ├── GlowButton.tsx
│   │   ├── PromotionCard.tsx
│   │   ├── PlatformCard.tsx
│   │   ├── TestimonialCarousel.tsx
│   │   ├── PaymentMarquee.tsx
│   │   ├── TimelineStep.tsx
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Promotions.tsx
│   │   ├── GamePlatforms.tsx
│   │   ├── PaymentMethods.tsx
│   │   ├── Stats.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CTA.tsx
│   │   └── FooterSection.tsx
│   ├── hooks/
│   │   ├── useScrollProgress.ts
│   │   ├── useInView.ts
│   │   └── useCountUp.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── styles/
│   │   └── animations.css
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Dependencies

### Core (Pre-installed)
- react
- react-dom
- typescript
- vite
- tailwindcss
- @radix-ui/* (shadcn dependencies)
- class-variance-authority
- clsx
- tailwind-merge
- lucide-react

### Animation (To Install)
```bash
npm install gsap @gsap/react
npm install three @react-three/fiber @types/three
```

### Fonts
```html
<!-- Google Fonts in index.html -->
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">
```

---

## Tailwind Configuration Extensions

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'buffalo-black': '#0a0a0a',
        'buffalo-red': '#1a0a0a',
        'buffalo-dark-red': '#8b0000',
        'buffalo-gold': '#d4af37',
        'buffalo-gold-dark': '#b8941f',
        'buffalo-coral': '#ff6b35',
      },
      fontFamily: {
        'display': ['Cinzel', 'serif'],
        'body': ['Inter', 'sans-serif'],
        'accent': ['Playfair Display', 'serif'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(212, 175, 55, 0.8)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
}
```

---

## CSS Custom Properties

```css
:root {
  /* Colors */
  --buffalo-black: #0a0a0a;
  --buffalo-red: #1a0a0a;
  --buffalo-dark-red: #8b0000;
  --buffalo-gold: #d4af37;
  --buffalo-gold-dark: #b8941f;
  --buffalo-coral: #ff6b35;
  
  /* Easing */
  --ease-dramatic: cubic-bezier(0.87, 0, 0.13, 1);
  --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-expo-in: cubic-bezier(0.7, 0, 0.84, 0);
  --ease-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  
  /* Durations */
  --duration-micro: 150ms;
  --duration-fast: 300ms;
  --duration-normal: 500ms;
  --duration-slow: 800ms;
  --duration-dramatic: 1200ms;
}
```

---

## Performance Budget

| Metric | Target |
|--------|--------|
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Time to Interactive | < 3.5s |
| Cumulative Layout Shift | < 0.1 |
| Animation Frame Rate | 60fps |

### Optimization Strategies
1. Lazy load below-fold sections
2. Use `will-change` sparingly
3. Implement `content-visibility: auto`
4. Preload critical fonts
5. Optimize images (WebP format)
6. Code-split sections

---

## Accessibility Requirements

- Respect `prefers-reduced-motion`
- Maintain 4.5:1 contrast ratio minimum
- All interactive elements keyboard accessible
- Focus states visible
- Semantic HTML structure
- ARIA labels where needed

---

## Build Commands

```bash
# Development
cd /mnt/okcomputer/output/app && npm run dev

# Production build
cd /mnt/okcomputer/output/app && npm run build

# Preview build
cd /mnt/okcomputer/output/app && npm run preview
```

---

## Deployment Checklist

- [ ] All images optimized
- [ ] Fonts preloaded
- [ ] Meta tags configured
- [ ] OG tags for social sharing
- [ ] Favicon set
- [ ] Analytics (optional)
- [ ] Build successful
- [ ] No console errors
- [ ] Responsive tested
- [ ] Animations smooth at 60fps
