# SwS Website Requirements Specification

## Vision Statement
A sleek, minimal website that embodies the Smarter with Science community's mission to democratize research through visual storytelling and clear navigation. The site serves as both a portal to community projects and a manifestation of the cyberpunk utopian aesthetic that represents our vision for science's future.

## Core Design Principles

### 1. Minimalism First
- **Single hero image** per page - no text overlays
- **Clean navigation** - SwS 🥼 logo only
- **No metrics/stats** - let the work speak for itself
- **Focused content** - one clear purpose per page

### 2. Visual Language
- **Aesthetic**: Utopian Studio Ghibli Cyberpunk
- **Color Palette**: 
  - Primary: Purple (#9333ea)
  - Secondary: Cyan (#06b6d4)
  - Background: Deep black (#0a0a0a)
  - Accents: Bioluminescent glows
- **Typography**: 
  - Headers: Orbitron (futuristic)
  - Body: Rajdhani (clean, technical)
  - Special: Press Start 2P (pixel art accents)

### 3. User Experience
- **Instant understanding** - purpose clear within 3 seconds
- **Effortless navigation** - maximum 2 clicks to any content
- **Mobile-first** - full functionality on all devices
- **Fast loading** - <2s on 3G connections

## Site Architecture

### Navigation Structure
```
SwS 🥼  |  About  |  Projects  |  Pods  |  Research  |  Science Sunday
```

### Page Specifications

#### 1. Homepage (/)
- **Hero**: Cosmic-to-molecular banner (no text)
- **Content**: Direct to Projects gallery
- **Purpose**: Visual impact → immediate engagement

#### 2. About (/about)
**Manifesto Format:**
- Brief, powerful statement of mission
- Holacracy structure visualization
- Community principles
- **Max length**: 500 words
- **Visual**: Abstract network/constellation graphic

#### 3. Projects (/projects)
**Gallery Layout:**
- Grid of project panels (2-3 columns)
- Each panel: Hero image + title + one-line description
- Hover: Subtle glow effect
- Click: Navigate to project detail page

**Individual Project Pages:**
- Hero image (GPT-4o generated in SwS style)
- Project overview (200 words max)
- Key components section
- Call to action: "Join this project"

**Initial Projects:**
1. eDNA Youth Explorers
2. Clean Air Classrooms  
3. Music of Life
4. The Time Bank

#### 4. Pods (/pods)
**Similar to Projects:**
- Panel gallery format
- Each pod = working group/sub-community
- Visual distinction from projects (different panel style)

**Initial Pods:**
1. Ocean Health
2. Clean Air
3. Community Tech
4. Youth Science

#### 5. Research (/research)
**Blog Format:**
- Science Stanley's personal research
- Chronological posts
- Categories: Decentralized Science, Community Tech, Ocean Health
- Each post: Hero image + excerpt + read more
- **Style**: Academic meets accessible

#### 6. Science Sunday (/science-sunday)
**Event Showcase:**
- Photo gallery of community gatherings
- Weekly meetup information
- "Building together" philosophy
- Location map/list
- How to start your own

## Content Strategy

### Visual Assets
- **All hero images**: GPT-4o generated in consistent style
- **Particle effects**: Subtle, not distracting
- **Animations**: Minimal, purposeful (hover states only)
- **Icons**: Custom pixel art where needed

### Text Content
- **Voice**: Professional yet approachable
- **Length**: Brevity is key (200-500 words per page)
- **Jargon**: Minimize, explain when necessary
- **Call to actions**: Clear, action-oriented

## Technical Requirements

### Performance
- Lighthouse score > 95
- First Contentful Paint < 1s
- Time to Interactive < 2s
- Bundle size < 200KB (excluding images)

### Accessibility
- WCAG 2.1 AA compliant
- Keyboard navigable
- Screen reader optimized
- Color contrast ratios meet standards

### SEO
- Semantic HTML structure
- Meta descriptions for all pages
- Open Graph tags
- Structured data markup
- XML sitemap

### Browser Support
- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Functionality Requirements

### Core Features
1. **Navigation**: Responsive, accessible mega-menu
2. **Search**: Basic content search (optional for v1)
3. **Contact**: Simple form for project inquiries
4. **Newsletter**: Email signup (footer placement)

### Content Management
- Markdown-based content
- Obsidian vault integration
- Hot reload during development
- Version control friendly

### Deployment
- Static site generation
- Vercel deployment
- GitHub Actions CI/CD
- Automatic preview deployments

## What NOT to Include

### Avoid These Elements
- User counters/metrics
- Social media feeds
- Comments sections
- User accounts/login
- Complex animations
- Stock photography
- Generic templates
- Cluttered layouts
- Multiple CTAs per page
- Sidebar navigation

## Success Criteria

### Launch Checklist
- [ ] All 6 main sections functional
- [ ] Mobile responsive on all pages
- [ ] Load time < 2s
- [ ] Zero broken links
- [ ] All images optimized
- [ ] SEO metadata complete
- [ ] Accessibility audit passed
- [ ] Cross-browser tested

### Quality Metrics
- Clean, professional appearance
- Consistent visual language
- Intuitive navigation
- Fast performance
- High engagement (measured post-launch)

## Iteration Philosophy
Start with this minimal viable site, then expand based on community needs. Every addition should be intentional and serve the mission of democratizing science.