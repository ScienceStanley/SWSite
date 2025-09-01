# Pod Profile Images

Store hero images for research pod profiles here.

## Guidelines

- **Format**: PNG or JPG
- **Size**: Optimized for web (< 500KB each)  
- **Dimensions**: 1200x600px (2:1 aspect ratio) for consistency
- **Style**: Match SwS visual aesthetic (purple/cyan cyberpunk utopian)
- **Content**: Show pods in action when possible - people collaborating, doing research, meeting
- **Naming**: Use descriptive, kebab-case names matching pod slugs

## Examples

- `ocean-health-edna-pod.png` - Lab work or field sampling
- `community-air-sensors-pod.jpg` - Sensor building or deployment  
- `bioacoustics-accessibility-pod.png` - Audio equipment or data visualization
- `youth-stem-explorers-bay-area.png` - Students doing science

## Content Ideas

### Show Pods in Action
- Laboratory work and analysis
- Field research and data collection
- Community meetings and workshops
- Collaborative building and making
- Presenting findings to communities
- Training and mentorship activities

### Avoid Generic Stock Images
- Use real pod members when possible (with consent)
- Show actual equipment and tools pods use
- Include diverse representation
- Focus on collaboration and community

## Alt Text

Always include descriptive alt text in the pod profile frontmatter:

```yaml
image: '/images/pods/your-pod-slug.png'
# Alt text goes in the pod content, not frontmatter
```

In content:
```markdown
![Pod members analyzing water samples in a community lab](~/assets/images/pods/ocean-health-edna-pod.png)
```

## Generation

Use the GPT-4o image generation pipeline for consistent SwS visual style:

```bash
npm run generate:pod-images
```

## Privacy & Consent

- Always get written consent before using photos of real people
- Consider using illustrations or stylized representations
- Blur faces if needed for privacy while showing activities
- Focus on hands, equipment, and collaborative activities rather than identifiable faces