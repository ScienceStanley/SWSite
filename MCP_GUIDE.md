# 🤖 MCP (Model Context Protocol) Setup Guide

This guide explains how to configure MCPs for AI-assisted development with Claude Code on the SwS website.

## 📚 What are MCPs?

MCPs (Model Context Protocols) are tools that extend Claude's capabilities, allowing it to:
- 🎭 **Playwright MCP**: Capture screenshots and interact with browsers
- 🌐 **Web Fetch MCP**: Fetch and analyze web content
- 📁 **Filesystem MCP**: Enhanced file operations
- 🗄️ **Database MCP**: Query and manage databases

## 🎯 Required MCPs for SwS Website

### Essential MCPs

| MCP | Purpose | Required |
|-----|---------|----------|
| **playwright-mcp** | Visual testing, screenshots | ✅ Yes |
| **web-fetch-mcp** | Fetching documentation | ✅ Yes |
| **filesystem** | File operations | Built-in |

## 🔧 Installation & Configuration

### Step 1: Install Claude Code Desktop

1. Download from [claude.ai/download](https://claude.ai/download)
2. Install and launch the application
3. Sign in with your Anthropic account

### Step 2: Configure MCPs

#### Method A: Automatic Configuration (Recommended)

```bash
# Run our setup script
npm run setup:mcps

# This will create the config file automatically
```

#### Method B: Manual Configuration

1. **Find your config location**:
   - macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
   - Windows: `%APPDATA%\Claude\claude_desktop_config.json`
   - Linux: `~/.config/claude/claude_desktop_config.json`

2. **Create/edit the configuration file**:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-playwright"
      ]
    },
    "web-fetch": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-fetch"
      ]
    }
  }
}
```

3. **Restart Claude Code** to load the new configuration

### Step 3: Verify Installation

In Claude Code, type:
```
Can you take a screenshot of the homepage at localhost:4321?
```

If configured correctly, Claude will use Playwright to capture the screenshot.

## 🎭 Playwright MCP Usage

### Capabilities
- Capture screenshots of pages
- Interact with page elements
- Test responsive designs
- Validate visual changes

### Example Commands

```bash
# Claude can execute these when asked:

# Capture homepage
"Take a screenshot of the homepage"

# Test mobile view
"Show me how the site looks on mobile"

# Capture specific element
"Screenshot the navigation menu"

# Test interaction
"Click the projects link and show me the page"
```

### Configuration Options

Advanced Playwright configuration in `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-playwright"
      ],
      "env": {
        "PLAYWRIGHT_HEADLESS": "true",
        "PLAYWRIGHT_BROWSER": "chromium",
        "PLAYWRIGHT_TIMEOUT": "30000"
      }
    }
  }
}
```

## 🌐 Web Fetch MCP Usage

### Capabilities
- Fetch web pages and documentation
- Extract content from URLs
- Analyze external resources
- Research implementation patterns

### Example Commands

```bash
# Claude can execute these when asked:

# Fetch documentation
"Look up the latest Astro.js routing documentation"

# Research patterns
"Find examples of cyberpunk website designs"

# Check external resource
"What's the latest version of Tailwind CSS?"
```

## 🔍 Troubleshooting MCPs

### MCP Not Working

**Symptom**: Claude says it can't use a tool

**Solutions**:
```bash
# 1. Check config file exists
ls ~/Library/Application\ Support/Claude/

# 2. Validate JSON syntax
cat ~/Library/Application\ Support/Claude/claude_desktop_config.json | jq .

# 3. Restart Claude Code
# Quit and relaunch the application
```

### Playwright Errors

**Symptom**: Screenshots fail or timeout

**Solutions**:
```bash
# 1. Install Playwright browsers
npx playwright install

# 2. Test Playwright directly
npx playwright screenshot http://localhost:4321 test.png

# 3. Check if dev server is running
curl http://localhost:4321
```

### Permission Issues

**Symptom**: "Permission denied" errors

**Solutions**:
```bash
# 1. Fix permissions on config
chmod 644 ~/Library/Application\ Support/Claude/claude_desktop_config.json

# 2. Ensure npx is accessible
which npx

# 3. Clear npm cache
npm cache clean --force
```

## 📦 Additional MCPs (Optional)

### GitHub MCP
For repository operations:

```json
{
  "github": {
    "command": "npx",
    "args": [
      "-y",
      "@modelcontextprotocol/server-github"
    ],
    "env": {
      "GITHUB_TOKEN": "your-github-token"
    }
  }
}
```

### Database MCP
For database operations:

```json
{
  "sqlite": {
    "command": "npx",
    "args": [
      "-y",
      "@modelcontextprotocol/server-sqlite",
      "path/to/database.db"
    ]
  }
}
```

## 🎯 Best Practices

### 1. Security
- Never commit MCP config files
- Use environment variables for sensitive data
- Limit MCP permissions appropriately

### 2. Performance
- Only enable MCPs you actually use
- Set appropriate timeouts
- Use headless mode for Playwright

### 3. Development Workflow
```bash
# Start your session with:
1. npm run dev (start server)
2. Open Claude Code
3. Ask Claude to verify MCPs: "Can you check if Playwright is working?"
4. Begin development
```

## 📝 Creating Custom MCPs

For project-specific tools, create custom MCPs:

### Example: Image Generation MCP

```javascript
// mcp-image-generator.js
import { Server } from '@modelcontextprotocol/sdk';
import OpenAI from 'openai';

const server = new Server({
  name: 'sws-image-generator',
  version: '1.0.0',
});

server.tool('generate-hero-image', async (params) => {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    organization: 'org-07BiNaHjJt3OGQ9NMraO2e3X'
  });
  
  const response = await openai.images.generate({
    model: 'gpt-image-1',
    prompt: `Cyberpunk utopian pixel art: ${params.description}`,
    size: '1536x1024',
  });
  
  return response.data[0].url;
});

server.start();
```

Add to config:
```json
{
  "sws-images": {
    "command": "node",
    "args": ["./mcp-image-generator.js"]
  }
}
```

## 🚀 Quick Start Checklist

- [ ] Claude Code Desktop installed
- [ ] Config file created at correct location
- [ ] Playwright MCP configured
- [ ] Web Fetch MCP configured
- [ ] Claude Code restarted
- [ ] MCPs verified working
- [ ] Dev server running (`npm run dev`)
- [ ] Ready to develop!

## 📚 Resources

- [MCP Documentation](https://modelcontextprotocol.io)
- [Claude Code Docs](https://docs.anthropic.com/claude-code)
- [Playwright Docs](https://playwright.dev)
- [SwS Context Files](.claude/)

## 💡 Pro Tips

1. **Test MCPs first**: Always verify MCPs are working before starting
2. **Use descriptive requests**: "Take a screenshot of the projects page on mobile" 
3. **Combine MCPs**: "Fetch the Astro docs and implement their latest pattern"
4. **Save screenshots**: Claude can save screenshots for documentation
5. **Automate repetitive tasks**: Create custom MCPs for common operations

---

Need help with MCPs?
- Check `.claude/CLAUDE.md` for context
- Review error logs in Claude Code
- Ask in [Discord](https://discord.gg/sws)