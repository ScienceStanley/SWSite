# 🚀 Developer Setup Guide

This guide will help you set up your development environment for the SwS website.

## 📋 Prerequisites

### Required Software

| Software | Version | Installation |
|----------|---------|--------------|
| **Node.js** | 18.17+ or 20.3+ | [nodejs.org](https://nodejs.org/) |
| **npm** | 9.0+ | Comes with Node.js |
| **Git** | 2.0+ | [git-scm.com](https://git-scm.com/) |
| **VS Code** | Latest | [code.visualstudio.com](https://code.visualstudio.com/) |

### Optional (But Recommended)

| Software | Purpose | Installation |
|----------|---------|--------------|
| **Claude Code** | AI-assisted development | [Claude Code Docs](https://docs.anthropic.com/claude-code) |
| **GitHub CLI** | PR management | `brew install gh` or [cli.github.com](https://cli.github.com/) |
| **Playwright** | Visual testing | Installed automatically |

## 🔧 Environment Setup

### Step 1: Clone the Repository

```bash
# Via SSH (recommended)
git clone git@github.com:smarterwithscience/sws-website.git

# Via HTTPS
git clone https://github.com/smarterwithscience/sws-website.git

# Enter directory
cd sws-website
```

### Step 2: Install Dependencies

```bash
# Install all dependencies
npm install

# If you encounter issues, try:
npm install --legacy-peer-deps
```

### Step 3: Configure Environment Variables

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your favorite editor
code .env  # or vim .env, nano .env, etc.
```

#### Required Environment Variables

```bash
# OpenAI API Configuration (REQUIRED for image generation)
OPENAI_API_KEY=sk-proj-YOUR_API_KEY_HERE
OPENAI_ORGANIZATION=org-07BiNaHjJt3OGQ9NMraO2e3X  # Use SwS org ID

# Image Model (DO NOT CHANGE)
IMAGE_MODEL=gpt-image-1  # Always use GPT-4o for better text rendering
```

#### Getting API Keys

1. **OpenAI API Key**:
   - Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
   - Create new secret key
   - Copy and paste into `.env`
   
   **Alternative**: If you have BEM installed:
   ```bash
   # Extract from BEM config
   grep openai ~/.config/bem/data/services.yaml
   ```

2. **Vercel Token** (for deployment):
   - Go to [vercel.com/account/tokens](https://vercel.com/account/tokens)
   - Create new token
   - Add to `.env`

### Step 4: Verify Setup

```bash
# Run setup verification
npm run check

# If all checks pass, start the dev server
npm run dev

# Open browser to http://localhost:4321
```

## 🎨 VS Code Setup

### Recommended Extensions

Create `.vscode/extensions.json` or install manually:

```json
{
  "recommendations": [
    "astro-build.astro-vscode",
    "bradlc.vscode-tailwindcss",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "GitHub.copilot",
    "ms-playwright.playwright"
  ]
}
```

### Workspace Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[astro]": {
    "editor.defaultFormatter": "astro-build.astro-vscode"
  },
  "tailwindCSS.experimental.classRegex": [
    ["class(?:Name)?\\s*=\\s*[\"']([^\"']*)[\"']", "([^\"']*)"]
  ],
  "files.associations": {
    "*.css": "tailwindcss"
  }
}
```

## 🤖 Claude Code Setup

If using Claude Code for AI-assisted development:

### Step 1: Install Claude Code CLI

```bash
# Install globally
npm install -g @anthropic/claude-code

# Or use directly with npx
npx claude-code
```

### Step 2: Configure MCPs (Model Context Protocol)

Create `~/.config/claude/config.json`:

```json
{
  "mcps": {
    "playwright": {
      "command": "npx",
      "args": ["@modelcontextprotocol/playwright-mcp"]
    },
    "web-fetch": {
      "command": "npx",
      "args": ["@modelcontextprotocol/web-fetch-mcp"]
    }
  }
}
```

### Step 3: Start Claude Code Session

```bash
# From project root
claude-code .

# Claude will automatically read .claude/CLAUDE.md for context
```

See [MCP_GUIDE.md](MCP_GUIDE.md) for detailed MCP configuration.

## 🏃 Common Development Tasks

### Starting Development

```bash
# Start dev server with hot reload
npm run dev

# Start and open browser automatically
npm run dev -- --open
```

### Code Quality

```bash
# Run all checks
npm run check

# Run individual checks
npm run check:astro    # Astro syntax check
npm run check:eslint   # ESLint check
npm run check:prettier # Prettier check

# Auto-fix issues
npm run fix            # Fix all
npm run fix:eslint     # Fix ESLint issues
npm run fix:prettier   # Fix formatting
```

### Building & Testing

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Run visual tests
npm run test:visual

# Update visual baselines
npm run visual:baseline
```

### Content Management

```bash
# List all content
npm run content:list

# List specific content type
npm run content:list:research
npm run content:list:pods

# Setup content workflow
npm run content:setup
```

### Image Generation

```bash
# Generate banner images
npm run generate:banner

# Generate project images
npm run generate:projects

# Generate all images
npm run generate:all
```

## 🔍 Troubleshooting

### Port Already in Use

```bash
# Error: Port 4321 is already in use

# Solution 1: Kill the process
npx kill-port 4321

# Solution 2: Use different port
npm run dev -- --port 4322
```

### Module Not Found Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Image Generation Fails

```bash
# Check API key is set
echo $OPENAI_API_KEY

# Test OpenAI connection
npm run test:openai

# Verify organization ID
# Should be: org-07BiNaHjJt3OGQ9NMraO2e3X
```

### Build Errors

```bash
# Clear Astro cache
rm -rf .astro dist

# Rebuild
npm run build
```

### Git Issues

```bash
# If you accidentally committed .env
git rm --cached .env
git commit -m "Remove .env from tracking"

# Reset to clean state
git clean -fdx
npm install
```

## 📚 Learning Resources

### Astro
- [Astro Docs](https://docs.astro.build)
- [Astro Discord](https://astro.build/chat)

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Tailwind Play](https://play.tailwindcss.com/)

### Project-Specific
- [.claude/](.claude/) - AI agent context
- [contexts/](contexts/) - Technology contexts
- [CONTRIBUTING.md](CONTRIBUTING.md) - Contribution guide

## 🎯 Next Steps

1. ✅ Environment is set up
2. 📖 Read [CONTRIBUTING.md](CONTRIBUTING.md)
3. 👀 Review `.claude/CLAUDE.md` for AI context
4. 🎨 Check existing pages for patterns
5. 🚀 Start building!

## 💡 Pro Tips

1. **Use AI assistance**: Claude Code understands the codebase
2. **Follow patterns**: Copy existing components as templates
3. **Test visually**: Always check mobile view
4. **Commit often**: Small, focused commits
5. **Ask questions**: The community is here to help

---

Need help? 
- 💬 [Discord](https://discord.gg/sws)
- 📧 [hello@smarterwithscience.org](mailto:hello@smarterwithscience.org)
- 🐛 [GitHub Issues](https://github.com/smarterwithscience/sws-website/issues)