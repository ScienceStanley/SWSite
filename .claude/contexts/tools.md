# SwS Website Tools & Systems Reference

## Core Development Stack

### Astro.js (v5.x)
**Purpose**: Static site generator with partial hydration
**Documentation**: https://docs.astro.build

#### Key Commands
```bash
# Development
npm run dev          # Start dev server on localhost:4321
npm run build        # Build for production
npm run preview      # Preview production build

# Create new Astro project with Astrowind
npm create astro@latest sws-website -- --template onwidget/astrowind --typescript strict
```

#### Key Concepts
- **Islands Architecture**: Interactive components in static pages
- **Content Collections**: Type-safe markdown handling
- **Partial Hydration**: Load JS only where needed
- **File-based Routing**: Pages mirror file structure

### Astrowind Template
**Purpose**: Professional component library and structure
**Repository**: https://github.com/onwidget/astrowind

#### Components We Use
- `Hero.astro` → Extended as `SwSHero.astro`
- `Header.astro` → Modified for SwS navigation
- `Footer.astro` → Simplified version
- `Picture.astro` → Responsive image handling

#### Customization Points
- `/src/config.yaml` - Site configuration
- `/tailwind.config.js` - Design system
- `/src/components/widgets/` - Component overrides

## Styling & Design

### Tailwind CSS (v3.x)
**Purpose**: Utility-first CSS framework
**Documentation**: https://tailwindcss.com/docs

#### SwS Configuration
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: { 600: '#9333ea' },    // Purple
        secondary: { 500: '#06b6d4' },  // Cyan
        dark: { 500: '#0a0a0a' }        // Black
      },
      fontFamily: {
        'display': ['Orbitron'],
        'body': ['Rajdhani'],
        'pixel': ['Press Start 2P']
      }
    }
  }
}
```

#### Critical Breakpoints
- `sm:` 640px - Mobile landscape
- `md:` 768px - Tablet
- `lg:` 1024px - Desktop (USE FOR NAVIGATION)
- `xl:` 1280px - Large desktop

### Fonts (@fontsource)
**Purpose**: Self-hosted web fonts
**Installation**:
```bash
npm install @fontsource/orbitron @fontsource/rajdhani @fontsource-variable/inter @fontsource/press-start-2p
```

## Image Generation

### GPT-4o (gpt-image-1)
**Purpose**: Consistent AI-generated imagery
**Model**: `gpt-image-1` (NOT DALL-E 3)
**Organization**: `org-07BiNaHjJt3OGQ9NMraO2e3X`

#### Generation Script
```typescript
// scripts/generate-gpt-image-1.ts
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  organization: 'org-07BiNaHjJt3OGQ9NMraO2e3X'
});

const response = await openai.images.generate({
  model: 'gpt-image-1',
  prompt: stylePrompt,
  size: '1024x1024',
  quality: 'standard',
  n: 1
});
```

#### Style Template
```
"Cyberpunk utopian [subject] in pixel art style inspired by Studio Ghibli.
Purple (#9333ea) and cyan (#06b6d4) color scheme.
Bioluminescent lighting on dark background.
16-bit pixel art with modern rendering.
Hopeful, community-oriented mood."
```

### Image Optimization
**Tool**: Sharp (built into Astro)
**Usage**: Automatic via Astro's `<Picture>` component

## Testing & Validation

### Playwright MCP
**Purpose**: Visual testing and validation
**Access**: Through Claude Code's MCP integration

#### Common Usage
```javascript
// Capture current state
await page.goto('http://localhost:4321');
await page.screenshot({ path: 'homepage.png', fullPage: true });

// Test responsive design
await page.setViewportSize({ width: 375, height: 667 }); // iPhone
await page.screenshot({ path: 'mobile.png' });

// Check for overlaps
const nav = await page.locator('nav');
const logo = await page.locator('.logo');
const navBox = await nav.boundingBox();
const logoBox = await logo.boundingBox();
// Compare positions to detect overlap
```

### Lighthouse
**Purpose**: Performance, accessibility, SEO audits
**Target Scores**: >95 across all categories

```bash
# Run via Chrome DevTools or CLI
lighthouse http://localhost:4321 --view
```

## Content Management

### Obsidian Vault Integration
**Purpose**: Single source of truth for content
**Location**: `/Users/stanley/Projects/SwS/`

#### Sync Script
```typescript
// scripts/sync-vault.ts
import { readVaultContent } from './utils/vault-reader';

const VAULT_PATH = '../../../../';
const PROJECTS_PATH = `${VAULT_PATH}/objects/projects`;
const PODS_PATH = `${VAULT_PATH}/objects/pods`;

async function syncContent() {
  const projects = await readVaultContent(PROJECTS_PATH);
  await transformToAstroContent(projects, './src/content/projects');
}
```

### Markdown Processing
**Tools**: 
- `remark` - Markdown processor
- `rehype` - HTML processor
- `mdx` - Interactive markdown

## Development Environment

### BEM (Backend Manager)
**Purpose**: Secure API credential management
**Location**: `~/.config/bem/data/services.yaml`

#### Retrieve OpenAI Key
```yaml
# In services.yaml
openai:
  api_key: sk-...
  organization: org-07BiNaHjJt3OGQ9NMraO2e3X
```

### VS Code Extensions
Recommended for SwS development:
- Astro
- Tailwind CSS IntelliSense
- Prettier
- ESLint
- GitLens

### Node.js & npm
**Required Version**: Node.js 18+ 
**Package Manager**: npm (comes with Node)

```bash
# Check versions
node --version  # Should be 18+
npm --version   # Should be 8+
```

## Deployment & Hosting

### Vercel
**Purpose**: Hosting and deployment
**Features**: Edge network, preview deployments, analytics

#### Setup
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Link to project
vercel link
```

#### Environment Variables
Set in Vercel dashboard:
- `OPENAI_API_KEY`
- `SITE_URL`
- Any other secrets

### GitHub Actions
**Purpose**: CI/CD automation
**Workflow**: `.github/workflows/deploy.yml`

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - uses: vercel/action@v20
```

## Monitoring & Analytics

### Vercel Analytics
**Purpose**: Web vitals and performance metrics
**Setup**: Automatic when deployed to Vercel

### Error Tracking (Optional)
**Tool**: Sentry
**Purpose**: Production error monitoring

```javascript
// astro.config.mjs
import sentry from '@sentry/astro';

export default {
  integrations: [
    sentry({
      dsn: process.env.SENTRY_DSN
    })
  ]
}
```

## Version Control

### Git
**Branching Strategy**:
- `main` - Production ready
- `develop` - Integration branch
- `feature/*` - New features
- `fix/*` - Bug fixes

### Commit Conventions
```bash
# Format: type(scope): message
feat(homepage): add hero banner
fix(nav): resolve overlap issue
docs(readme): update setup instructions
style(global): apply SwS color scheme
```

## Performance Tools

### Bundle Analysis
```bash
# Analyze bundle size
npm run build -- --analyze
```

### Image Optimization Pipeline
1. Generate with GPT-4o at 2048x2048
2. Process with Sharp to multiple sizes
3. Serve with `<Picture>` component
4. Use WebP format with JPEG fallback

## Accessibility Tools

### axe DevTools
**Purpose**: Accessibility testing
**Usage**: Browser extension for Chrome/Firefox

### Screen Readers
Test with:
- NVDA (Windows)
- JAWS (Windows)
- VoiceOver (macOS/iOS)
- TalkBack (Android)

## Documentation Tools

### Markdown
**Purpose**: All documentation and content
**Flavor**: CommonMark with GitHub extensions

### Mermaid
**Purpose**: Diagrams in markdown
```mermaid
graph TD
    A[User] --> B[Website]
    B --> C[Vault]
    C --> D[Content]
```

## File Management

### Directory Structure
```bash
# Navigate efficiently
alias sws='cd /Users/stanley/Projects/SwS/org/website/sws-site/sws-astrowind'
alias vault='cd /Users/stanley/Projects/SwS'
alias neo='cd /Users/stanley/Projects/SwS/org/website_neo'
```

### File Watching
```bash
# Watch for changes
npm run dev  # Astro dev server with HMR
```

## Troubleshooting Quick Reference

### Common Issues & Solutions

#### Navigation Overlap
```css
/* Change in Header.astro */
md:grid → lg:grid
```

#### Missing Fonts
```bash
npm install @fontsource/orbitron @fontsource/rajdhani
```

#### GPT-4o API Hanging
```javascript
// Add organization header
organization: 'org-07BiNaHjJt3OGQ9NMraO2e3X'
```

#### Build Failures
```bash
# Clear cache and rebuild
rm -rf node_modules .astro
npm install
npm run build
```

## Command Cheatsheet

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build production
npm run preview          # Preview build

# Testing
npm run test:visual      # Playwright tests
npm run test:a11y        # Accessibility

# Deployment
vercel --prod           # Deploy to production
vercel                  # Deploy preview

# Content
npm run sync:vault      # Sync from Obsidian
npm run generate:images # Create GPT-4o images

# Maintenance
npm audit fix           # Fix vulnerabilities
npm update             # Update dependencies
```

---

*This is a living document. Update it as new tools are added or workflows change.*