# 🧬 SwS Website - Smarter with Science

> **Science for communities, by communities.** The official website for the Smarter with Science community - democratizing science through community-driven research.

**SwS Website** is built on [Astro](https://astro.build/) + [Tailwind CSS](https://tailwindcss.com/) using the AstroWind template as a foundation, customized with our cyberpunk utopian aesthetic.

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/smarterwithscience/sws-website.git
cd sws-website/sws-astrowind

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:4321
```

## 🎨 Visual Style

Our website embodies a **cyberpunk utopian** aesthetic:

- **Colors**: Purple (#9333ea) and Cyan (#06b6d4) on dark backgrounds
- **Typography**: Orbitron (headers), Rajdhani (body)
- **Design**: Minimal, clean, with subtle glow effects
- **Philosophy**: Let the science speak through beauty

## 📁 Project Structure

```
sws-astrowind/
├── src/
│   ├── pages/          # Route pages
│   ├── components/     # Reusable components
│   ├── layouts/        # Page layouts
│   ├── content/        # Markdown content
│   └── assets/         # Images, styles
├── public/             # Static assets
├── scripts/            # Build & utility scripts
├── tests/              # Visual & unit tests
└── contexts/           # AI agent contexts
```

## 🛠️ Technology Stack

- **Framework**: [Astro](https://astro.build) v4.x
- **Styling**: Tailwind CSS with custom SwS design system
- **Content**: Markdown with content collections
- **Testing**: Playwright for visual regression
- **Deployment**: Vercel (automatic from main branch)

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
