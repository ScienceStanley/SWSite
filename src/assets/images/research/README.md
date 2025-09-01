# Research Article Images

Store hero images for research articles here.

## Guidelines

- **Format**: PNG or JPG
- **Size**: Optimized for web (< 500KB each)  
- **Dimensions**: 1200x600px (2:1 aspect ratio) for best display
- **Style**: Match SwS visual aesthetic (purple/cyan cyberpunk utopian)
- **Naming**: Use descriptive, kebab-case names matching article slugs

## Examples

- `edna-youth-ocean-monitoring-pilot.png`
- `community-air-sensor-network-launch.jpg`
- `bioacoustics-coral-reef-monitoring.png`

## Alt Text

Always include descriptive alt text in the article frontmatter for accessibility:

```yaml
image: '/images/research/your-image.png'
alt: 'High school students collecting water samples from urban harbor'
```

## Generation

Use the GPT-4o image generation pipeline for consistent SwS visual style:

```bash
npm run generate:research-images
```