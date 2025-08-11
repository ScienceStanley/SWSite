import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import sharp from 'sharp';

// List of placeholder images we need to generate
const placeholderImages = [
  {
    path: 'public/images/placeholders/projects/project-subspace-rift.png',
    title: 'Subspace Rift',
    color: '#9333ea',
    secondaryColor: '#06b6d4',
  },
  {
    path: 'public/images/placeholders/projects/project-temporal-anomaly.png',
    title: 'Temporal Anomaly',
    color: '#06b6d4',
    secondaryColor: '#9333ea',
  },
  {
    path: 'public/images/placeholders/projects/project-chroniton-radiation.png',
    title: 'Chroniton Radiation',
    color: '#ec4899',
    secondaryColor: '#06b6d4',
  },
];

async function generatePlaceholder(config: (typeof placeholderImages)[0]) {
  const width = 800;
  const height = 600;

  // Create directory if it doesn't exist
  const dir = dirname(config.path);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }

  // Create SVG with gradient and title
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${config.color};stop-opacity:0.8" />
          <stop offset="100%" style="stop-color:${config.secondaryColor};stop-opacity:0.8" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <rect width="${width}" height="${height}" fill="#0a0a0a"/>
      <rect x="50" y="50" width="${width - 100}" height="${height - 100}" fill="url(#grad)" opacity="0.3" rx="20"/>
      <text x="${width / 2}" y="${height / 2}" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="white" text-anchor="middle" filter="url(#glow)">${config.title}</text>
      <text x="${width / 2}" y="${height / 2 + 60}" font-family="Arial, sans-serif" font-size="24" fill="${config.secondaryColor}" text-anchor="middle">PLACEHOLDER IMAGE</text>
    </svg>
  `;

  // Convert SVG to PNG using Sharp
  await sharp(Buffer.from(svg)).png().toFile(config.path);

  console.log(`✓ Generated ${config.path}`);
}

async function main() {
  console.log('Generating missing placeholder images...\n');

  for (const config of placeholderImages) {
    await generatePlaceholder(config);
  }

  console.log('\n✨ All placeholder images generated!');
}

main().catch(console.error);
