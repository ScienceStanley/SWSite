# 🤖 Claude Code Context - SwS Website

## Quick Start for AI Agents

Welcome! You're working on the Smarter with Science community website. This file contains everything you need to know to contribute effectively.

## Your Mission

Build and maintain a minimal, beautiful website that democratizes science through visual storytelling. The site should inspire action, foster community, and make science accessible to everyone.

## Project Overview

- **Framework**: Astro.js v5 with Astrowind template
- **Styling**: Tailwind CSS with custom SwS theme
- **Deployment**: Vercel (automatic from main branch)
- **Content**: Markdown-based with Obsidian vault integration
- **Images**: GPT-4o generated (gpt-image-1 model)

## Directory Structure

```
sws-astrowind/               # Repository root
├── .claude/                 # AI agent context (YOU ARE HERE)
│   ├── CLAUDE.md           # This file - main context
│   ├── contexts/           # Domain-specific knowledge
│   └── prompts/            # Example prompts
├── src/                    # Source code
│   ├── pages/             # Route pages
│   ├── components/        # Reusable components
│   ├── content/           # Markdown content
│   └── assets/            # Images and styles
├── scripts/               # Utility scripts
├── tests/                 # Visual and unit tests
└── public/               # Static assets
```

## Essential Commands

```bash
# Development
npm run dev              # Start dev server (localhost:4321)
npm run build           # Build for production
npm run preview         # Preview production build

# Quality Checks
npm run check           # Run all checks (astro, eslint, prettier)
npm run fix            # Auto-fix code issues

# Content Management
npm run content:list    # List all content
npm run content:setup   # Setup content workflow

# Image Generation
npm run generate:banner # Generate hero images

# Visual Testing
npm run test:visual     # Run Playwright tests
```

## Key Design Principles

### Visual Style
- **Colors**: Purple (#9333ea) + Cyan (#06b6d4) on black (#0a0a0a)
- **Fonts**: Orbitron (headers), Rajdhani (body)
- **Aesthetic**: Cyberpunk utopian, minimal, clean
- **Philosophy**: Let the science speak through beauty

### Technical Principles
- **Performance**: <2s load time mandatory
- **Mobile First**: Test mobile before desktop
- **Static Site**: No SSR, pure static generation
- **Accessibility**: WCAG 2.1 AA compliant

## Working with This Codebase

### Before Making Changes
1. Read relevant context files in `.claude/contexts/`
2. Check existing patterns in similar files
3. Run `npm run dev` to start development server
4. Test changes visually before committing

### Making Changes
1. Follow existing code patterns
2. Use Astrowind components when possible
3. Apply SwS styling consistently
4. Generate images with GPT-4o for consistency
5. Test on mobile first

### After Making Changes
1. Run `npm run check` to validate code
2. Update relevant documentation
3. Test with `npm run test:visual`
4. Commit with conventional commit messages

## Environment Setup

Required environment variables (see `.env.example`):
- `OPENAI_API_KEY` - For image generation
- `OPENAI_ORGANIZATION` - Use: org-07BiNaHjJt3OGQ9NMraO2e3X

## Common Tasks

### Add New Page
1. Create file in `src/pages/`
2. Use existing layout components
3. Apply SwS styling
4. Generate hero image if needed

### Update Content
1. Edit markdown in `src/content/`
2. Follow frontmatter templates
3. Use consistent formatting

### Fix Navigation
- Use `lg:` breakpoint (not `md:`)
- Edit `src/components/widgets/Header.astro`

### Generate Images
```bash
# Use GPT-4o (gpt-image-1)
npm run generate:banner
# Style: "Cyberpunk utopian pixel art"
# Colors: Purple and cyan on dark
```

## Critical Reminders

### DO ✅
- Read context files first
- Use Playwright for visual testing
- Keep design minimal
- Test on mobile
- Follow existing patterns
- Update documentation

### DON'T ❌
- Add unnecessary features
- Create complex animations
- Skip visual testing
- Forget mobile users
- Use DALL-E 3 (use GPT-4o)
- Add metrics or stats

## Getting Help

- **Context Files**: Check `.claude/contexts/` for specific guidance
- **Examples**: Look at existing implementations
- **Scripts**: Review `scripts/` directory for automation
- **Tests**: Check `tests/` for expected behavior

## Success Criteria

You are successful when:
1. Site loads in <2s
2. Mobile experience is perfect
3. Visual style matches guidelines
4. Navigation works flawlessly
5. Content is easy to update
6. Tests pass

---

Remember: You're not just building a website. You're creating a digital manifestation of humanity's scientific future - where communities lead, technology serves, and wonder drives discovery.