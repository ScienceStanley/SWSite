# 🤖 Claude Code Context Directory

This directory contains context files specifically designed for AI agents (particularly Claude Code) to understand and work effectively with the SwS website codebase.

## Purpose

These files provide AI agents with:
- Project understanding and mission
- Technical architecture details
- Code conventions and patterns
- Common tasks and solutions
- Tool configurations

## How to Use (For Humans)

When using Claude Code or similar AI coding assistants:

1. **Start a session** in the repository root
2. The AI will automatically read `CLAUDE.md` for context
3. Reference specific context files when needed
4. Use example prompts from `/prompts` directory

## How to Use (For AI Agents)

1. **Always start** by reading `CLAUDE.md`
2. **Check relevant context** in `/contexts` before major tasks
3. **Follow patterns** documented in these files
4. **Update documentation** when making significant changes

## Directory Structure

```
.claude/
├── README.md          # This file - explains the directory
├── CLAUDE.md          # Main operational context for AI agents
├── contexts/          # Domain-specific context files
│   ├── architecture.md    # Technical architecture details
│   ├── requirements.md    # Project requirements
│   ├── style-guide.md     # Visual and code style guide
│   ├── tools.md           # Available tools and MCPs
│   ├── testing.md         # Testing strategies
│   └── deployment.md      # Deployment procedures
└── prompts/           # Example prompts for common tasks
    ├── add-page.md        # How to add a new page
    ├── fix-bug.md         # Bug fixing workflow
    ├── update-content.md  # Content update process
    └── generate-image.md  # Image generation guide
```

## Contributing to Context Files

When updating these files:

1. **Be concise** - AI agents have context limits
2. **Be specific** - Include exact commands and paths
3. **Be current** - Update when architecture changes
4. **Be practical** - Focus on actionable information

## Example Usage

```bash
# Human starting a Claude Code session
$ claude-code .

# Claude Code automatically reads context
[Claude]: I've read the context files. I understand this is the SwS website
          using Astro.js with a cyberpunk aesthetic. How can I help today?

# Human asks for help
Human: Can you add a new team page?

# Claude references context and implements
[Claude]: I'll create a team page following the SwS patterns...
          [Creates page using templates and conventions from context]
```

## Maintenance

These files should be updated when:
- Architecture changes significantly
- New tools or dependencies are added
- Common patterns emerge
- Frequent questions arise

---

*Last Updated: [Current Date]*
*Maintained by: SwS Development Team*