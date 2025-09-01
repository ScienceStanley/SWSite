# SwS Website Technical Architecture

## Foundation: Astrowind Template

### Why Astrowind
After extensive experimentation with vanilla Astro.js, we've determined that **Astrowind** provides the optimal foundation:
- **Production-ready components** that can be customized
- **Professional structure** that scales
- **Built-in optimizations** for performance
- **Responsive design patterns** that work
- **SEO and accessibility** baked in

### Initial Setup
```bash
# Create new Astrowind project
npm create astro@latest sws-website -- --template onwidget/astrowind --typescript strict

# Key modifications from default:
# 1. Remove all demo content
# 2. Apply SwS visual theme
# 3. Simplify navigation
# 4. Create custom components
```

## Technology Stack

### Core Framework
- **Astro 5.x** - Static site generator with partial hydration
- **Astrowind Template** - Professional component library
- **TypeScript** - Type safety and better DX

### Styling
- **Tailwind CSS 3.x** - Utility-first styling
- **Custom Configuration**:
  ```javascript
  // SwS color system
  colors: {
    primary: { 600: '#9333ea' },
    secondary: { 500: '#06b6d4' },
    dark: { 500: '#0a0a0a' }
  }
  ```

### Content Management
- **Markdown** - For blog posts and documentation
- **MDX** - For interactive content
- **Obsidian Vault** - Source of truth for content
- **Content Collections** - Type-safe content handling

### Image Pipeline
- **GPT-4o (gpt-image-1)** - Custom image generation
- **Sharp** - Image optimization
- **Astro Image** - Responsive image component

### Development Tools
- **Vite** - Fast HMR and building
- **Playwright** - Visual testing and validation
- **ESLint** - Code quality
- **Prettier** - Code formatting

## Project Structure

```
sws-website/
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── hero/        # Hero banners
│   │   │   ├── projects/    # Project images
│   │   │   └── ui/          # UI elements
│   │   └── styles/
│   │       └── tailwind.css
│   ├── components/
│   │   ├── widgets/         # Astrowind components
│   │   │   ├── SwSHero.astro      # Custom hero
│   │   │   └── ProjectCard.astro   # Project panels
│   │   ├── ui/              # Base UI components
│   │   └── SwSCustomStyles.astro   # Global styles
│   ├── content/
│   │   ├── projects/        # Project content
│   │   ├── pods/            # Pod content
│   │   └── research/        # Blog posts
│   ├── layouts/
│   │   └── PageLayout.astro
│   ├── pages/
│   │   ├── index.astro      # Homepage
│   │   ├── about.astro
│   │   ├── projects/
│   │   ├── pods/
│   │   ├── research/
│   │   └── science-sunday.astro
│   └── utils/
│       └── vault-sync.ts    # Obsidian integration
├── public/
│   └── images/              # Static images
├── scripts/
│   ├── generate-images.ts   # GPT-4o integration
│   └── sync-vault.ts        # Content sync
└── astro.config.ts
```

## Key Architectural Decisions

### 1. Astrowind-First Approach
**Decision**: Start with Astrowind, customize heavily
**Rationale**: 
- Saves 100+ hours of component development
- Professional patterns we can learn from
- Easier to maintain and upgrade

**Implementation**:
```typescript
// Don't fight Astrowind, embrace and extend
import Hero from '~/components/widgets/Hero.astro';
// Create SwS variant
import SwSHero from '~/components/widgets/SwSHero.astro';
```

### 2. Static Generation Only
**Decision**: No SSR, pure static site
**Rationale**:
- Fastest possible performance
- Simplest deployment
- Best SEO
- No server costs

### 3. Obsidian as CMS
**Decision**: Pull content from vault at build time
**Rationale**:
- Content lives with knowledge base
- Version controlled
- Markdown-native
- Community can contribute

**Implementation**:
```typescript
// scripts/sync-vault.ts
async function syncFromVault() {
  const vaultPath = '../../../objects/projects';
  const projects = await readVaultContent(vaultPath);
  await transformToAstroContent(projects);
}
```

### 4. Component Composition
**Decision**: Extend Astrowind components, don't replace
**Rationale**:
- Maintain upgrade path
- Leverage tested patterns
- Focus on customization

### 5. Image Generation Pipeline
**Decision**: GPT-4o for all hero images
**Rationale**:
- Consistent visual style
- Unlimited unique assets
- No licensing issues

**Implementation**:
```typescript
// Use gpt-image-1 model with organization header
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  organization: 'org-07BiNaHjJt3OGQ9NMraO2e3X'
});
```

## Build & Deployment Pipeline

### Development Workflow
```bash
# 1. Start development
npm run dev

# 2. Make changes with hot reload
# 3. Test with Playwright
npm run test:visual

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

### Continuous Integration
```yaml
# .github/workflows/deploy.yml
on:
  push:
    branches: [main]
jobs:
  deploy:
    steps:
      - Checkout
      - Setup Node
      - Install dependencies
      - Sync vault content
      - Generate images
      - Build site
      - Deploy to Vercel
```

### Deployment Strategy
- **Hosting**: Vercel (optimal for Astro)
- **CDN**: Vercel Edge Network
- **Preview Deployments**: Automatic for PRs
- **Production**: Manual promotion

## Performance Optimizations

### Image Handling
```astro
<!-- Use Astro's Picture component -->
<Picture
  src={heroImage}
  widths={[400, 768, 1024, 2040]}
  sizes="(max-width: 767px) 400px, 
         (max-width: 1023px) 768px, 
         1024px"
  format="webp"
  loading="eager"  // For above-fold
  loading="lazy"   // For below-fold
/>
```

### CSS Strategy
- **Tailwind purging**: Remove unused styles
- **Critical CSS**: Inline above-fold styles
- **Font loading**: Use font-display: swap

### JavaScript Approach
- **Zero JS by default**: HTML/CSS only where possible
- **Partial hydration**: Interactive islands only
- **Code splitting**: Lazy load components

## Responsive Design Strategy

### Breakpoints (Tailwind defaults)
- **sm**: 640px (Mobile landscape)
- **md**: 768px (Tablet)
- **lg**: 1024px (Desktop)
- **xl**: 1280px (Large desktop)

### Navigation Behavior
- **< lg**: Hamburger menu
- **>= lg**: Full navigation bar

**Critical Learning**: Use `lg:` breakpoint for navigation grid to prevent overlap

## Security Considerations

### API Keys
- **Never commit secrets**
- Use environment variables
- BEM system for local development
- Vercel environment for production

### Content Security
- Sanitize markdown content
- Validate image uploads
- CORS headers configured
- Rate limiting on API endpoints

## Monitoring & Analytics

### Performance Monitoring
- Vercel Analytics (built-in)
- Web Vitals tracking
- Error logging with Sentry (optional)

### User Analytics
- Privacy-focused (no cookies)
- Server-side analytics only
- Aggregate data collection

## Scaling Considerations

### Content Growth
- Lazy load content lists
- Pagination for blog/projects
- Search index generation
- Static API endpoints

### Traffic Scaling
- Vercel auto-scaling
- Edge caching
- Image optimization
- CDN distribution

## Development Best Practices

### Code Organization
1. One component per file
2. Colocate styles with components
3. Clear naming conventions
4. TypeScript for type safety

### Testing Strategy
1. Visual regression with Playwright
2. Accessibility testing
3. Performance budgets
4. Cross-browser validation

### Documentation
1. Inline code comments
2. README for each major section
3. CLAUDE.md for AI context
4. Architecture decision records

## Common Pitfalls to Avoid

### From Our Experience
1. **Don't fight Astrowind** - Extend, don't replace
2. **Navigation overlap** - Use proper breakpoints (lg: not md:)
3. **Too much content** - Minimalism is key
4. **Complex animations** - Keep it subtle
5. **Ignoring mobile** - Test mobile first

### Performance Traps
1. Unoptimized images
2. Too many fonts
3. Excessive JavaScript
4. Deep component nesting
5. Synchronous API calls

## Migration Path

### From Current Site
1. Export content to markdown
2. Generate new images in consistent style
3. Map routes to new structure
4. Implement redirects
5. Maintain SEO equity

### Future Upgrades
- Astrowind updates: Follow changelog
- Astro major versions: Test thoroughly
- Tailwind updates: Check breaking changes
- Component evolution: Maintain backwards compatibility