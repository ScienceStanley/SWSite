# 🧬 SwS Website - Smarter with Science

<div align="center">
  <img src="src/assets/images/ui/sws-logo-icon-v2.png" alt="SwS Logo" width="120" />
  
  **Science for communities, by communities**
  
  [![Astro](https://img.shields.io/badge/Astro-v5.0-FF5D01?logo=astro)](https://astro.build)
  [![Tailwind](https://img.shields.io/badge/Tailwind-v3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
  [![License](https://img.shields.io/badge/License-MIT-9333EA)](LICENSE.md)
  [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](CONTRIBUTING.md)
</div>

---

## 🌟 About

The **Smarter with Science (SwS)** website is the digital home of our community-driven science initiative. Built with a cyberpunk utopian aesthetic, it showcases our projects, connects researchers, and democratizes scientific discovery through beautiful, accessible design.

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm 9+
- **Git** for version control
- **Claude Code** (optional, for AI-assisted development)

### Installation

```bash
# Clone the repository
git clone https://github.com/smarterwithscience/sws-website.git
cd sws-website

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev

# Open browser to http://localhost:4321
```

## 📖 Documentation

- **[SETUP.md](SETUP.md)** - Detailed setup instructions
- **[CONTRIBUTING.md](CONTRIBUTING.md)** - How to contribute
- **[MCP_GUIDE.md](MCP_GUIDE.md)** - AI agent configuration
- **[.claude/](.claude/)** - Claude Code context files

## 🎨 Design System

Our website embodies a **cyberpunk utopian** aesthetic:

| Element | Value | Usage |
|---------|-------|-------|
| **Primary Color** | Purple `#9333EA` | CTAs, links, emphasis |
| **Secondary Color** | Cyan `#06B6D4` | Accents, highlights |
| **Background** | Deep Black `#0A0A0A` | Main background |
| **Header Font** | Orbitron | Futuristic, bold |
| **Body Font** | Rajdhani | Clean, technical |

## 📁 Project Structure

```
sws-website/
├── .claude/            # AI agent context files
├── .github/            # GitHub workflows and templates
├── src/
│   ├── assets/         # Images, styles, fonts
│   ├── components/     # Reusable Astro components
│   ├── content/        # Markdown content (blog, projects, etc.)
│   ├── layouts/        # Page layouts
│   ├── pages/          # Route pages
│   └── utils/          # Utility functions
├── public/             # Static assets
├── scripts/            # Build and utility scripts
├── tests/              # Test files
└── package.json        # Dependencies and scripts
```

## 🛠️ Technology Stack

- **Framework**: [Astro](https://astro.build) v5.x - Static site generator
- **Styling**: [Tailwind CSS](https://tailwindcss.com) v3.x - Utility-first CSS
- **Template**: [AstroWind](https://github.com/onwidget/astrowind) - Professional template
- **Images**: GPT-4o (gpt-image-1) - AI-generated imagery
- **Testing**: [Playwright](https://playwright.dev) - Visual regression testing
- **Deployment**: [Vercel](https://vercel.com) - Edge deployment
- **Content**: Markdown with content collections

## 👥 For Different Contributors

### For Developers

```bash
# Run tests
npm run test

# Build for production
npm run build

# Preview production build
npm run preview

# Run visual tests
npm run test:visual
```

### For Content Contributors

1. **Add Research Article**: Create markdown file in `src/content/placeholders/blog/`
2. **Add Project**: Create markdown file in `src/content/placeholders/projects/`
3. **Update Text**: Edit existing `.astro` or `.md` files
4. **Add Images**: Place in `public/images/` with descriptive names

### For Designers (Hi Zach! 👋)

**Visual Review Process:**

1. Run `npm run dev` to start local server
2. Make design changes (or describe them)
3. Run `npm run capture` to generate screenshots
4. Review changes in `tests/visual/report.html`
5. Approve or request adjustments

**No coding required!** Just describe what you want changed, and our AI agents or developers will implement it.

## 🤖 AI Agent Development

This project is optimized for AI-assisted development. Context files help agents understand the project:

- `CLAUDE.md` - Main AI context
- `ZACH.md` - Visual collaboration context
- `contexts/*.md` - Technology-specific contexts

### Generating New Content

```bash
# Generate new project page
npm run generate:project "Project Name"

# Generate research article
npm run generate:research "Article Title"

# Generate hero images
npm run generate:images
```

## 🔄 Obsidian Vault Integration

This website lives within the SwS Obsidian vault at `/org/website/`. Content flows:

```
Obsidian Vault → Sync Scripts → Website Content → Build → Deploy
```

### Syncing Content

```bash
# Pull latest from vault
npm run sync:pull

# Push changes to vault
npm run sync:push

# Full sync
npm run sync
```

## 📊 Visual Testing

We use Playwright for visual regression testing:

```bash
# Capture current state
npm run test:visual

# View report
open tests/visual/report.html

# Update baselines
npm run test:visual:update
```

## 🚢 Deployment

The site auto-deploys to Vercel on push to `main`:

- **Production**: https://smarterwithscience.org
- **Preview**: Every PR gets a preview URL
- **Staging**: `develop` branch deploys to staging

### Manual Deploy

```bash
# Deploy to production
npm run deploy

# Deploy preview
npm run deploy:preview
```

## 🎯 Performance Targets

We maintain strict performance standards:

- **First Contentful Paint**: <1s
- **Time to Interactive**: <2s
- **Lighthouse Score**: >95
- **Bundle Size**: <50KB JS

## 📝 Content Guidelines

### Writing Style

- **Clear**: No jargon unless necessary
- **Inclusive**: Science is for everyone
- **Action-oriented**: Focus on what people can DO
- **Community-first**: Highlight collaboration

### Image Requirements

- **Hero Images**: 1920x1080px minimum
- **Project Cards**: 800x600px
- **Format**: WebP preferred, PNG/JPG fallback
- **Optimization**: Run through `npm run optimize:images`

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

**Quick version:**

1. Fork the repo
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Make changes
4. Run tests (`npm run test`)
5. Commit (`git commit -m 'Add amazing feature'`)
6. Push (`git push origin feature/amazing-feature`)
7. Open Pull Request

## 🐛 Troubleshooting

### Common Issues

**Port already in use:**

```bash
# Kill process on port 4321
npx kill-port 4321
```

**Images not loading:**

```bash
# Regenerate image cache
npm run clean:images
npm run generate:images
```

**Build fails:**

```bash
# Clear all caches
npm run clean
npm install
npm run build
```

## 📄 License

MIT License - see [LICENSE](LICENSE.md) for details.

## 🙏 Acknowledgments

- Built with [Astrowind](https://github.com/onwidget/astrowind)
- Inspired by the global community science movement
- Powered by curiosity and collaboration

## 📞 Contact

- **Website**: [smarterwithscience.org](https://smarterwithscience.org)
- **Email**: hello@smarterwithscience.org
- **Discord**: [Join our community](https://discord.gg/sws)
- **GitHub**: [@smarterwithscience](https://github.com/smarterwithscience)

---

**Remember**: We're not just building a website. We're creating a digital manifestation of humanity's scientific future - where communities lead, technology serves, and wonder drives discovery.

_Science for communities, by communities._ 💜🔬✨
