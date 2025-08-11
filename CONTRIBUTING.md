# 🤝 Contributing to SwS Website

Thank you for your interest in contributing to the Smarter with Science website! We believe science is for everyone, and so is contributing to our project.

## 🌟 Ways to Contribute

### 1. Code Contributions

- Fix bugs
- Add new features
- Improve performance
- Enhance accessibility

### 2. Content Contributions

- Write research articles
- Add project descriptions
- Improve documentation
- Create tutorials

### 3. Design Contributions

- Suggest UI improvements
- Create graphics/illustrations
- Improve user experience
- Design new components

### 4. Community Contributions

- Report bugs
- Suggest features
- Review pull requests
- Help other contributors

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Git installed
- GitHub account
- Basic familiarity with terminal/command line

### Setup Your Development Environment

1. **Fork the repository**

   ```bash
   # Go to https://github.com/smarterwithscience/sws-website
   # Click "Fork" button
   ```

2. **Clone your fork**

   ```bash
   git clone https://github.com/YOUR_USERNAME/sws-website.git
   cd sws-website/sws-astrowind
   ```

3. **Add upstream remote**

   ```bash
   git remote add upstream https://github.com/smarterwithscience/sws-website.git
   ```

4. **Install dependencies**

   ```bash
   npm install
   ```

5. **Start development server**
   ```bash
   npm run dev
   # Open http://localhost:4321
   ```

## 📝 Making Changes

### For Code Changes

1. **Create a feature branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow existing code style
   - Add comments for complex logic
   - Update tests if needed

3. **Test your changes**

   ```bash
   # Run development server
   npm run dev

   # Run tests
   npm run test

   # Check for linting errors
   npm run lint
   ```

4. **Capture visual changes**
   ```bash
   npm run test:visual
   # Review report at tests/visual/report.html
   ```

### For Content Changes

1. **Research Articles**
   - Create new `.md` file in `src/content/placeholders/blog/`
   - Use this frontmatter template:

   ```yaml
   ---
   title: 'Your Article Title'
   excerpt: 'Brief description'
   publishDate: '2024-01-01'
   author: 'Your Name'
   category: 'Category Name'
   tags: ['tag1', 'tag2']
   ---
   ```

2. **Project Pages**
   - Create new `.md` file in `src/content/placeholders/projects/`
   - Use this frontmatter template:

   ```yaml
   ---
   title: 'Project Name'
   description: 'Project description'
   category: 'Category'
   image: '/images/projects/your-image.png'
   featured: false
   ---
   ```

3. **Images**
   - Place in `public/images/` with descriptive names
   - Optimize images before adding (use WebP when possible)
   - Include alt text for accessibility

### For Design Changes (Special Instructions for Zach)

Hey Zach! 👋 Here's your no-code workflow:

1. **Describe what you want changed**
   - Open an issue with label `design`
   - Include screenshots or sketches
   - Describe the desired outcome

2. **Review changes visually**
   - We'll implement your design
   - You'll get screenshots to review
   - Approve or request adjustments

3. **Use our visual tools**

   ```bash
   # Start the site locally
   npm run dev

   # View visual test report
   open tests/visual/report.html
   ```

## 🔄 Submitting Changes

### Creating a Pull Request

1. **Commit your changes**

   ```bash
   git add .
   git commit -m "feat: add amazing new feature"
   ```

2. **Push to your fork**

   ```bash
   git push origin feature/your-feature-name
   ```

3. **Open Pull Request**
   - Go to https://github.com/smarterwithscience/sws-website
   - Click "New Pull Request"
   - Select your branch
   - Fill out the PR template

### Commit Message Convention

We use conventional commits:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc)
- `refactor:` Code refactoring
- `test:` Test additions or changes
- `chore:` Maintenance tasks

Examples:

```bash
feat: add dark mode toggle
fix: resolve navigation overlap on mobile
docs: update README with new instructions
style: format code with prettier
```

## 🎨 Style Guidelines

### Code Style

- **JavaScript/TypeScript**: Use Prettier defaults
- **CSS**: Use Tailwind classes when possible
- **Components**: Follow existing patterns
- **Naming**: Use descriptive, self-documenting names

### Visual Style

- **Colors**:
  - Primary: Purple (#9333ea)
  - Secondary: Cyan (#06b6d4)
  - Background: Dark (#0a0a0a)
- **Typography**:
  - Headers: Orbitron
  - Body: Rajdhani
- **Effects**: Subtle glows, smooth transitions
- **Philosophy**: Minimal, clean, cyberpunk utopian

### Content Style

- **Clear**: Avoid jargon unless necessary
- **Inclusive**: Write for all audiences
- **Action-oriented**: Focus on what people can do
- **Community-first**: Emphasize collaboration

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm run test

# Run visual tests
npm run test:visual

# Run specific test
npm run test -- --grep "test name"
```

### Writing Tests

- Add visual tests for new pages
- Test responsive layouts
- Verify accessibility standards
- Check performance metrics

## 🤖 AI-Assisted Development

We encourage using AI tools for development:

1. **Context Files**: Read `CLAUDE.md` and `ZACH.md` for AI context
2. **Generation Scripts**: Use our automated content generators
3. **Visual Testing**: AI can help analyze visual regression tests

## 📚 Resources

### Documentation

- [Astro Docs](https://docs.astro.build)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Playwright Docs](https://playwright.dev)

### SwS Specific

- `CLAUDE.md` - AI agent context
- `ZACH.md` - Visual collaboration guide
- `contexts/` - Technology-specific guides

## 🚫 What NOT to Do

- Don't commit directly to `main` branch
- Don't include sensitive information
- Don't break existing functionality
- Don't ignore accessibility
- Don't skip tests

## ❓ Getting Help

### Where to Ask Questions

1. **GitHub Issues**: For bugs and features
2. **Discord**: For real-time help
3. **Discussions**: For general questions

### Before Asking

- Search existing issues
- Check documentation
- Try troubleshooting steps
- Provide context and error messages

## 🎉 Recognition

We value all contributions! Contributors will be:

- Listed in our Contributors section
- Mentioned in release notes
- Invited to community events
- Given credit for their work

## 📜 Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of:

- Age, body size, disability
- Ethnicity, gender identity and expression
- Level of experience, education
- Nationality, personal appearance
- Race, religion, or sexual identity

### Expected Behavior

- Be respectful and inclusive
- Accept constructive criticism
- Focus on what's best for the community
- Show empathy towards others

### Unacceptable Behavior

- Harassment or discriminatory language
- Personal attacks
- Trolling or inflammatory comments
- Public or private harassment

### Enforcement

Violations may result in:

1. Warning
2. Temporary ban
3. Permanent ban

Report issues to: conduct@smarterwithscience.org

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to democratizing science!** 🔬💜

Every contribution, no matter how small, helps make science more accessible to communities worldwide.

_Science for communities, by communities._
