# SwS Research Content Drafts

This directory contains **draft research articles** for the SwS website. These are real, approved content pieces ready to replace the Star Trek placeholder content.

## Content Guidelines

### Article Categories
Match these with the research page filters:
- **Environmental Science** - Ocean health, air quality, climate studies
- **Community Health** - Public health initiatives, accessibility research  
- **Biotechnology** - Bioacoustics, eDNA, lab techniques
- **Data Science** - Analysis methods, visualization, open data
- **Citizen Science** - Community-driven research methodologies
- **Open Hardware** - DIY instruments, accessible lab equipment

### Required Frontmatter
```yaml
---
title: 'Your Article Title'
excerpt: 'Brief 1-2 sentence summary for preview cards'
publishDate: '2025-01-15'  # YYYY-MM-DD format
author: 'Author Name'
category: 'Environmental Science'  # Must match categories above
image: '/images/research/your-image.png'  # Optional hero image
tags: ['research', 'community', 'ocean-health']  # 3-5 relevant tags
placeholder: false  # Set to false for real content
draft: false  # Set to true while still writing
---
```

### Content Structure
1. **Opening Hook** - Why this matters to communities
2. **Context/Background** - Set up the problem or opportunity  
3. **Methods/Approach** - How was this research done?
4. **Key Findings** - What did we discover?
5. **Community Impact** - How does this help real communities?
6. **Next Steps** - What's coming next?
7. **Get Involved** - How readers can contribute/participate

### Voice & Tone
- **Accessible** - No jargon without explanation
- **Community-focused** - Emphasize people over papers
- **Action-oriented** - What can readers do with this?
- **Optimistic** - Science for positive change
- **Inclusive** - Welcome newcomers to science

## Workflow

1. **Draft** - Write article in this directory
2. **Review** - Community feedback and technical review
3. **Approve** - Final approval from research lead
4. **Publish** - Move to production content directory
5. **Archive** - Move placeholder content to archive

## File Naming Convention
Use kebab-case with descriptive names:
- `ocean-health-edna-sampling-results.md`
- `community-air-sensor-network-launch.md`
- `bioacoustics-coral-reef-monitoring.md`

## Images
- Store research images in `src/assets/images/research/`  
- Use descriptive filenames
- Optimize for web (< 500KB each)
- Include alt text for accessibility