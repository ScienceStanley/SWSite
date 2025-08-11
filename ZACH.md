# 👋 ZACH.md - Complete Development & Visual Collaboration Guide

> **AI Agents**: This file contains everything needed for Zach to set up, run, and develop the SwS website, plus special instructions for visual collaboration.

## 🚀 Quick Start (Get Running in 5 Minutes)

### Prerequisites
```bash
# Check if you have Node.js (v18+ required)
node --version

# Check if you have npm
npm --version

# If not, install Node.js from https://nodejs.org/
```

### 1. Clone & Setup
```bash
# Clone the repository
git clone [repository-url]
cd sws-site/sws-astrowind

# Install dependencies
npm install

# Create environment file for API keys
cp .env.example .env
```

### 2. Configure API Keys
```bash
# Edit .env file and add:
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_ORGANIZATION=org-07BiNaHjJt3OGQ9NMraO2e3X

# Get API key from: https://platform.openai.com/api-keys
# Or from BEM: ~/.config/bem/data/services.yaml
```

### 3. Start Development Server
```bash
# Start the dev server
npm run dev

# Open in browser
open http://localhost:4321

# 🎉 You're running!
```

## 🛠️ Complete Dev Environment Setup

### Essential Tools Installation

#### 1. Visual Studio Code (Recommended)
```bash
# Download from: https://code.visualstudio.com/

# Install helpful extensions:
code --install-extension astro-build.astro-vscode
code --install-extension bradlc.vscode-tailwindcss
code --install-extension esbenp.prettier-vscode
```

#### 2. Berthier Environment Manager (BEM)
```bash
# For managing secrets and API keys
curl -sSL https://bem.sh/install | bash

# Configure OpenAI credentials
bem set openai --api-key YOUR_KEY
```

#### 3. Playwright (For Visual Testing)
```bash
# Install Playwright for visual testing
npx playwright install

# Run visual tests
npm run test:visual
```

### Project Structure
```
sws-astrowind/
├── src/
│   ├── pages/         # Website pages
│   ├── components/    # Reusable components
│   ├── assets/        # Images and static files
│   └── styles/        # Global styles
├── scripts/           # Utility scripts
│   ├── generate-banner-4o.ts  # GPT-4o image generation
│   └── visual-test.ts         # Visual testing
├── public/            # Static assets
├── tests/             # Test files
└── .env              # Environment variables (create this!)
```

## 🎨 Image Generation System

### Using GPT-4o for All Images
We use **GPT-4o (gpt-image-1)** exclusively for image generation because it provides better text rendering than DALL-E 3.

#### Generate New Banner
```bash
# Generate homepage banner with GPT-4o
npm run generate:banner

# Or run directly:
npx tsx scripts/generate-banner-4o.ts
```

#### Image Generation Settings
- **Model**: gpt-image-1 (GPT-4o)
- **Size**: 1536x1024 (widescreen)
- **Quality**: high
- **Style**: Cyberpunk utopian
- **Colors**: Purple (#9333ea), Cyan (#06b6d4)

#### Create Custom Images
```javascript
// Example: Generate a new hero image
// Edit scripts/generate-banner-4o.ts with your prompt
const prompt = "Your custom image description here";
```

## 📋 Common Development Tasks

### Building & Deployment

#### Local Development
```bash
# Start dev server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

#### Deploy to Production
```bash
# Build and deploy to Vercel
npm run deploy

# Or use Vercel CLI
vercel --prod
```

### Testing & Quality

#### Run All Tests
```bash
# Type checking
npm run typecheck

# Linting
npm run lint

# Format code
npm run format

# Visual regression testing
npm run test:visual
```

#### Visual Testing Workflow
```bash
# 1. Capture baseline screenshots
npm run visual:baseline

# 2. Make your changes

# 3. Run visual comparison
npm run visual:compare

# 4. Review changes
open tests/visual/report.html
```

## 🎨 Visual Collaboration Workflow

### Communication Style

**DO:**
- Show visual examples (screenshots, mockups)
- Present multiple options visually
- Use before/after comparisons
- Explain impact on user experience
- Focus on the "what" not the "how"

**DON'T:**
- Show code snippets
- Use technical jargon
- Explain implementation details
- Assume technical knowledge
- Make changes without showing results

### Visual Development Process

#### 1. Capture Current State
```bash
# Take screenshot of current page
npm run capture:page home

# Shows: "Here's the current homepage"
```

#### 2. Create Variations
```bash
# Generate design options
npm run generate:options

# Creates 3 different visual approaches
```

#### 3. Review & Iterate
```bash
# Start visual review server
npm run dev:visual

# Opens split-screen with live reload
# Make changes and see them instantly
```

## 🎯 Design System Reference

### SwS Brand Colors
```css
/* Primary Colors */
--color-purple: #9333ea;
--color-cyan: #06b6d4;

/* Background */
--color-dark: #0a0a0a;
--color-black: #000000;

/* Text */
--color-white: #ffffff;
--color-gray: #9ca3af;
```

### Typography
```css
/* Fonts */
--font-heading: 'Orbitron', sans-serif;  /* Headers */
--font-body: 'Rajdhani', sans-serif;     /* Body text */
--font-mono: 'Fira Code', monospace;     /* Code */

/* Sizes */
--text-xs: 0.75rem;
--text-sm: 0.875rem;
--text-base: 1rem;
--text-lg: 1.125rem;
--text-xl: 1.25rem;
--text-2xl: 1.5rem;
--text-3xl: 1.875rem;
--text-4xl: 2.25rem;
--text-5xl: 3rem;
```

### Spacing Scale
```css
/* Consistent spacing */
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
```

## 🔧 Troubleshooting

### Common Issues & Solutions

#### Dev Server Won't Start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

#### Images Not Loading
```bash
# Check image paths
ls src/assets/images/hero/

# Regenerate images
npm run generate:images
```

#### Build Errors
```bash
# Check for TypeScript errors
npm run typecheck

# Fix linting issues
npm run lint:fix

# Clear Astro cache
rm -rf .astro
npm run build
```

#### API Key Issues
```bash
# Verify .env file exists
cat .env

# Check API key is set
echo $OPENAI_API_KEY

# Test API connection
npx tsx scripts/test-openai.ts
```

## 📸 Visual Testing Guide

### Setting Up Visual Tests
```bash
# Install Playwright browsers
npx playwright install chromium

# Create baseline screenshots
npm run visual:update
```

### Running Visual Tests
```bash
# Run tests and generate report
npm run visual:test

# Open HTML report
npm run visual:report
```

### Updating Baselines
```bash
# When design changes are intentional
npm run visual:update

# Commit the new baselines
git add tests/visual/screenshots/
git commit -m "Update visual baselines"
```

## 🚢 Deployment Checklist

Before deploying to production:

- [ ] **Build Success**: `npm run build` completes without errors
- [ ] **Type Check**: `npm run typecheck` passes
- [ ] **Lint Check**: `npm run lint` shows no errors
- [ ] **Visual Test**: All visual tests pass
- [ ] **Performance**: Lighthouse score > 90
- [ ] **Mobile Test**: Works on mobile devices
- [ ] **API Keys**: Production keys configured
- [ ] **Images Optimized**: All images compressed
- [ ] **SEO Ready**: Meta tags and OG images set
- [ ] **Analytics**: Tracking codes installed

## 💡 Pro Tips

### Performance Optimization
```bash
# Optimize all images
npm run optimize:images

# Check bundle size
npm run analyze

# Test performance
npm run lighthouse
```

### Quick Iterations
```bash
# Split terminal for efficiency
# Terminal 1: Run dev server
npm run dev

# Terminal 2: Run visual tests
npm run visual:watch

# Terminal 3: Generate images as needed
npm run generate:banner
```

### Keyboard Shortcuts
- `Cmd+Shift+P`: Command palette in VS Code
- `Cmd+P`: Quick file open
- `Cmd+B`: Toggle sidebar
- `Cmd+S`: Save and hot reload

## 📚 Additional Resources

### Documentation
- [Astro Docs](https://docs.astro.build)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [OpenAI API](https://platform.openai.com/docs)

### SwS Specific
- `REQS.md`: Project requirements
- `ARCH.md`: Architecture decisions
- `STYLE.md`: Visual style guide
- `CLAUDE.md`: AI agent context

### Support
- **Discord**: [Join SwS Community](https://discord.gg/smarterwithscience)
- **Issues**: Report bugs in GitHub Issues
- **Email**: tech@smarterwithscience.com

## 🎯 Success Metrics

You know the setup is working when:
- ✅ Dev server runs at http://localhost:4321
- ✅ Homepage loads with banner image
- ✅ Navigation works without overlap
- ✅ Projects page shows real projects
- ✅ Mobile view is responsive
- ✅ Images generate successfully
- ✅ Visual tests pass
- ✅ Build completes without errors

---

**Remember**: This is a living document. Update it as you discover new workflows or encounter issues that others might face.

_Last Updated: Setup for GPT-4o image generation and comprehensive dev environment_