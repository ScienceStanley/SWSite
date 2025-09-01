# SwS Style Guide

## Cultural Ethos

### Our Vision
**"Science for communities, by communities"**

We believe the future of science is:
- **Decentralized** - No gatekeepers
- **Accessible** - No barriers
- **Community-driven** - Real needs, real solutions
- **Open** - Transparent methods, shared results
- **Joyful** - Science should spark wonder

### Voice & Tone

#### Writing Style
- **Professional yet approachable** - PhD-level ideas in plain language
- **Optimistic but realistic** - Hope grounded in action
- **Inclusive always** - No assumed knowledge
- **Active voice** - "We discovered" not "It was discovered"
- **Story-driven** - People and impact, not just data

#### Content Principles
```
DO: "Youth explorers collected 50 water samples to track ocean health"
DON'T: "50 samples were collected for environmental DNA analysis"

DO: "Join us this Science Sunday to build air sensors"
DON'T: "Attendance at weekly gatherings facilitates sensor construction"
```

## Visual Language

### Aesthetic: Utopian Studio Ghibli Cyberpunk

#### Core Concept
Imagine if Hayao Miyazaki designed the interface for a benevolent AI in 2050. Organic warmth meets digital precision. Nature and technology in harmony, not conflict.

#### Visual Pillars
1. **Organic Tech** - Flowing lines, natural forms in digital space
2. **Hopeful Futures** - Light in darkness, growth through technology
3. **Community Warmth** - Human connection in digital aesthetics
4. **Scientific Wonder** - Making the invisible visible and beautiful

### Color System

#### Primary Palette
```css
--primary-purple: #9333ea;  /* Bioluminescent purple */
--secondary-cyan: #06b6d4;  /* Deep ocean cyan */
--background-black: #0a0a0a; /* Space black */
```

#### Extended Palette
```css
/* Purple spectrum */
--purple-50: #faf5ff;   /* Lightest tint */
--purple-300: #d8b4fe;  /* Soft accent */
--purple-600: #9333ea;  /* Primary */
--purple-900: #581c87;  /* Deep shadow */

/* Cyan spectrum */
--cyan-50: #ecfeff;     /* Lightest tint */
--cyan-300: #67e8f9;    /* Bright accent */
--cyan-500: #06b6d4;    /* Primary */
--cyan-900: #164e63;    /* Deep shadow */

/* Neutral spectrum */
--gray-100: #f3f4f6;    /* Light text on dark */
--gray-400: #9ca3af;    /* Muted text */
--gray-900: #111827;    /* Near black */
```

#### Color Usage Rules
1. **Purple** - Primary actions, highlights, focus states
2. **Cyan** - Secondary actions, links, accents
3. **Black** - Backgrounds, creating depth
4. **White** - Text, creating contrast
5. **Gradients** - Purple→Cyan for special elements only

### Typography

#### Font Stack
```css
/* Headings - Futuristic but readable */
font-family: 'Orbitron', 'Inter', system-ui, sans-serif;

/* Body text - Clean and technical */
font-family: 'Rajdhani', 'Inter', system-ui, sans-serif;

/* Special elements - Pixel art nostalgia */
font-family: 'Press Start 2P', 'Courier New', monospace;
```

#### Type Scale
```css
/* Mobile-first sizing */
--text-xs: 0.75rem;   /* 12px */
--text-sm: 0.875rem;  /* 14px */
--text-base: 1rem;    /* 16px */
--text-lg: 1.125rem;  /* 18px */
--text-xl: 1.25rem;   /* 20px */
--text-2xl: 1.5rem;   /* 24px */
--text-3xl: 1.875rem; /* 30px */
--text-4xl: 2.25rem;  /* 36px */
--text-5xl: 3rem;     /* 48px */
```

### Visual Effects

#### Glow System
```css
/* Subtle glow for interactive elements */
.glow-purple {
  box-shadow: 0 0 20px rgba(147, 51, 234, 0.5);
}

.glow-cyan {
  box-shadow: 0 0 20px rgba(6, 182, 212, 0.5);
}

/* Text glow for emphasis */
.text-glow {
  text-shadow: 0 0 10px currentColor;
}
```

#### Particle Effects
- **Subtle floating particles** in hero sections
- **Speed**: Slow, meditative (20s cycles)
- **Opacity**: Low (0.3-0.5)
- **Size**: Small (2-4px)
- **Movement**: Vertical drift with slight rotation

#### Animations
```css
/* All animations should be subtle and purposeful */
--transition-fast: 150ms;
--transition-base: 300ms;
--transition-slow: 500ms;

/* Easing functions */
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
```

### Component Patterns

#### Cards
```css
/* Base card style */
.card {
  background: rgba(10, 10, 10, 0.8);
  border: 1px solid rgba(147, 51, 234, 0.2);
  border-radius: 0.5rem;
  padding: 1.5rem;
  transition: all 300ms ease;
}

.card:hover {
  border-color: rgba(6, 182, 212, 0.5);
  box-shadow: 0 0 30px rgba(6, 182, 212, 0.3);
}
```

#### Buttons
```css
/* Primary CTA */
.btn-primary {
  background: linear-gradient(135deg, #9333ea, #7c3aed);
  color: white;
  padding: 0.75rem 2rem;
  border-radius: 9999px;
  font-weight: 600;
  transition: all 300ms ease;
}

.btn-primary:hover {
  box-shadow: 0 0 30px rgba(147, 51, 234, 0.6);
  transform: translateY(-2px);
}
```

### Image Guidelines

#### Hero Images
- **Aspect ratio**: 16:9 for desktop, 4:3 for mobile
- **Style**: Painterly digital art, not photorealistic
- **Lighting**: Bioluminescent, ethereal
- **Composition**: Rule of thirds, clear focal point
- **Color grading**: Purple/cyan tints, deep shadows

#### GPT-4o Prompt Template
```
"Cyberpunk utopian [subject] in pixel art style inspired by Studio Ghibli.

Visual elements:
- Purple (#9333ea) and cyan (#06b6d4) color scheme
- Bioluminescent lighting effects
- Dark background with subtle glow
- [Specific subject details]

Style: 16-bit pixel art with modern rendering. Warm despite the tech.
Mood: Hopeful, wonder-filled, community-oriented.
Composition: [Specific composition notes]"
```

### Layout Principles

#### Spacing System
```css
/* Based on 0.25rem (4px) */
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-24: 6rem;     /* 96px */
```

#### Grid System
- **Mobile**: Single column
- **Tablet** (768px+): 2 columns
- **Desktop** (1024px+): 3 columns for galleries
- **Gap**: 1.5rem (24px) between items

#### Visual Hierarchy
1. **Hero image** - Maximum visual weight
2. **Headings** - Clear, bold, gradient text
3. **CTAs** - Glowing buttons, can't miss
4. **Body text** - Readable, sufficient contrast
5. **Metadata** - Muted, supporting role

### Accessibility Standards

#### Color Contrast
- **Large text** (>18px): 3:1 minimum
- **Body text**: 4.5:1 minimum
- **Interactive elements**: Clear focus states
- **Error states**: Not just color (add icons)

#### Interactive Elements
```css
/* Focus states must be obvious */
:focus {
  outline: 2px solid #06b6d4;
  outline-offset: 2px;
}

/* Hover states for mouse users */
:hover {
  /* Transform or glow, not just color change */
}
```

### Do's and Don'ts

#### DO ✅
- Use gradients sparingly for emphasis
- Maintain consistent spacing
- Test on real devices
- Respect user motion preferences
- Keep animations subtle
- Use semantic HTML
- Optimize images before upload

#### DON'T ❌
- Overcrowd layouts
- Use more than 3 fonts
- Animate everything
- Forget dark mode is default
- Use stock photography
- Add decorative particles everywhere
- Sacrifice readability for aesthetics

### Component Library

#### Essential Components
1. **SwSHero** - Minimal hero with optional particles
2. **ProjectCard** - Gallery panel with hover state
3. **NavBar** - Responsive with mobile menu
4. **Footer** - Minimal with key links
5. **Button** - Primary/Secondary variants
6. **BlogPost** - Article layout
7. **Gallery** - Grid layout for projects/pods

#### Component Principles
- **Single responsibility** - One job per component
- **Composable** - Build complex from simple
- **Accessible** - ARIA labels, keyboard nav
- **Performant** - Lazy load, optimized
- **Documented** - Clear props, usage examples

### Quality Checklist

#### Before Deploy
- [ ] Colors match brand palette
- [ ] Typography is consistent
- [ ] Images are optimized (<100KB each)
- [ ] Animations respect prefers-reduced-motion
- [ ] Focus states are visible
- [ ] Mobile layout tested
- [ ] Loading states designed
- [ ] Error states handled
- [ ] Print stylesheet exists
- [ ] Meta images created

### Evolution Principles

As the design system grows:
1. **Document changes** - Update this guide
2. **Maintain consistency** - New matches old
3. **User feedback first** - Data over opinion
4. **Performance always** - Beauty can't be slow
5. **Accessibility forever** - Everyone belongs

Remember: We're not just building a website. We're crafting a digital manifestation of humanity's scientific future - one where communities lead, technology serves, and wonder drives discovery.