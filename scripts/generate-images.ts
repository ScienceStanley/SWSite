import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import fetch from 'node-fetch';
import yaml from 'js-yaml';

// Configuration
const MODEL = 'dall-e-3'; // Using DALL-E 3 for high quality image generation
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

// Get API key from environment or BEM
async function getApiKey(): Promise<string> {
  // First check environment variable
  if (process.env.OPENAI_API_KEY) {
    return process.env.OPENAI_API_KEY;
  }

  // Then try BEM (Berthier Environment Manager)
  const bemPath = path.join(process.env.HOME!, '.berthier/env/services/openai.env');
  try {
    const content = await fs.readFile(bemPath, 'utf-8');
    const match = content.match(/API_KEY="([^"]+)"/);
    if (match && match[1]) {
      return match[1];
    }
    throw new Error('API_KEY not found in BEM openai.env');
  } catch (error) {
    console.error('Failed to read BEM config:', error);
    throw new Error('Please set OPENAI_API_KEY environment variable or configure BEM');
  }
}

// Create SwS-styled prompt
function createSwSPrompt(subject: string, type: 'hero' | 'project' | 'ui' = 'hero'): string {
  const baseStyle = `
Cyberpunk utopian pixel art style inspired by Studio Ghibli.

Visual style:
- 16-bit pixel art with modern rendering techniques
- Purple (#9333ea) and cyan (#06b6d4) color scheme
- Deep black background (#0a0a0a)
- Bioluminescent lighting effects
- Organic forms mixed with technological elements
`;

  switch (type) {
    case 'hero':
      return `${baseStyle}
Subject: ${subject}

Composition:
- Wide cinematic format (16:9 aspect ratio)
- Rule of thirds with clear focal point
- Depth through layering
- No text or logos

Mood:
- Hopeful and wonder-filled
- Community and collaboration themed
- Warm despite the technology
- Accessible, not intimidating

Quality: High detail pixel art, clean edges, no blur`;

    case 'project':
      return `${baseStyle}
Project concept: ${subject}

Composition:
- Square format, centered subject
- Clear focal point
- Balanced composition
- No text

Style: Community science, collaborative spirit
Mood: Inspiring, accessible, innovative`;

    case 'ui':
      return `${baseStyle}
UI element: ${subject}

Composition:
- Clean, minimal design
- Works at multiple sizes
- Clear silhouette and form
- No text unless specified

Style: Interface element for scientific community
Mood: Professional yet approachable, modern
Quality: Crisp pixel art, scalable design`;

    default:
      return baseStyle + '\n' + subject;
  }
}

// Generate and save image
async function generateImage(
  prompt: string,
  outputPath: string,
  size: '1024x1024' | '512x512' | '256x256' = '1024x1024'
): Promise<string> {
  const apiKey = await getApiKey();

  const openai = new OpenAI({
    apiKey,
    organization: ORGANIZATION,
  });

  console.log('\n🎨 Generating image...');
  console.log('Prompt:', prompt.substring(0, 150) + '...');
  console.log('Size:', size);

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt,
      size: size,
      quality: 'high',
      n: 1,
    });

    // Handle both URL and base64 responses
    const imageData = response.data[0];
    let buffer: Buffer;

    if (imageData.url) {
      // DALL-E style - URL response
      console.log('📥 Downloading image from URL...');
      const imageResponse = await fetch(imageData.url);
      buffer = await imageResponse.buffer();
    } else if (imageData.b64_json) {
      // GPT-4o style - base64 response
      console.log('📥 Processing base64 image...');
      buffer = Buffer.from(imageData.b64_json, 'base64');
    } else {
      throw new Error('No image URL or base64 data received');
    }

    // Ensure directory exists
    const dir = path.dirname(outputPath);
    await fs.mkdir(dir, { recursive: true });

    await fs.writeFile(outputPath, buffer);

    console.log('✅ Image saved to:', outputPath);
    return outputPath;
  } catch (error) {
    console.error('❌ Error generating image:', error);
    throw error;
  }
}

// Image generation queue
const imageQueue = [
  // High-res logo/title treatment
  {
    name: 'sws-logo-title-hires',
    type: 'hero' as const,
    subject:
      'LOGO DESIGN: "Smarter with Science" text logo in clean, bold, futuristic pixel art style. The text should be the ONLY element - no background scene, no people, just pure typography. Use a thick, blocky sci-fi font with perfect pixel edges. Main text in bright purple (#9333ea) with cyan (#06b6d4) glow/outline effects. Add subtle circuit board patterns integrated into the letterforms. Include a small atom/orbital icon element integrated with the text. The design should be minimal, impactful, and work well at any size. Think NASA logo meets pixel art meets cyberpunk. Make it feel premium, scientific, and approachable. High contrast against dark background.',
    path: 'hero/sws-logo-title-hires.png',
  },
  // Main homepage banner with text
  {
    name: 'sws-main-banner',
    type: 'hero' as const,
    subject: `"Smarter with Science" typographic title design in warm Studio Ghibli-inspired pixel art.

CRITICAL REQUIREMENTS:
- Text: "Smarter with Science" as the central focus
- Typography: Bold, readable pixel art lettering with soft edges
- Color Palette: 
  * Primary text in warm white (#fef3c7) with subtle amber glow
  * Secondary accents in soft purple (#c084fc) and gentle cyan (#67e8f9)
  * Background: Deep warm charcoal (#1a1a1a) transitioning to midnight blue
- Style: Cozy scientific wonderland, like a warm laboratory in a Ghibli film
- Elements around text:
  * Floating bioluminescent molecules with soft purple/cyan glows
  * Gentle particle effects suggesting stardust and discovery
  * Subtle DNA helixes that look organic, not harsh
  * Warm light rays emanating from behind the text
- Composition: 
  * 16:9 aspect ratio (1920x1080)
  * Text perfectly centered with breathing room
  * Balanced negative space
  * Clear hierarchy with "Smarter with Science" as hero element
- Quality: Ultra high resolution, crisp pixel art at 1024x1024 upscaled to 2048x2048
- Mood: Inviting, warm, wonder-filled, accessible science for everyone
- Avoid: Cold blues, harsh cyberpunk elements, intimidating tech`,
    path: 'hero/sws-main-banner.png',
    size: '1024x1024' as const,
  },
  {
    name: 'edna-youth',
    type: 'project' as const,
    subject:
      'Young explorers on a bioluminescent beach collecting water samples at night. Glowing plankton in the water, kids with scientific equipment, sense of wonder and discovery.',
    path: 'projects/edna-youth.png',
  },
  {
    name: 'clean-air',
    type: 'project' as const,
    subject:
      'Children in a bright classroom with visible air particles being cleaned by DIY sensors and plants. Sunlight streaming through windows showing particle movement.',
    path: 'projects/clean-air.png',
  },
  {
    name: 'music-of-life',
    type: 'project' as const,
    subject:
      'DNA double helix transforming into musical notes and sound waves, with visual representation of genetic sequences becoming melodies.',
    path: 'projects/music-of-life.png',
  },
  {
    name: 'time-bank',
    type: 'project' as const,
    subject:
      'Community members exchanging glowing time crystals in a circular economy visualization. People of different professions sharing skills.',
    path: 'projects/time-bank.png',
  },

  // NEW: Logo and branding elements
  {
    name: 'sws-logo-icon',
    type: 'ui' as const,
    subject:
      'Lab coat emoji 🥼 in pixel art style. Clean white lab coat silhouette exactly like the standard emoji - simple, recognizable, minimal. Add only very subtle touches: tiny purple stitch detail on pocket, faint cyan button highlights. 95% standard lab coat emoji, 5% cyberpunk. Must look like the emoji at first glance. 16-bit pixel art, clean edges, works at 32x32px.',
    path: 'ui/sws-logo-icon.png',
  },

  // NEW: Page hero banners
  {
    name: 'about-hero',
    type: 'hero' as const,
    subject:
      'Decentralized network of glowing nodes forming into a DNA double helix structure. Network nodes represent communities worldwide, connected by flowing light streams. Organic tech fusion.',
    path: 'hero/about-hero.png',
  },
  {
    name: 'pods-hero',
    type: 'hero' as const,
    subject:
      'Floating bio-laboratories connected by streams of light in a cyberpunk landscape. Each pod is a different color and contains different scientific equipment, representing diverse research communities.',
    path: 'hero/pods-hero.png',
  },
  {
    name: 'science-sunday-hero',
    type: 'hero' as const,
    subject:
      'Global map showing glowing meetup locations under aurora borealis. Cities lit up with purple and cyan lights, connected by flowing data streams. Community gathering visualization.',
    path: 'hero/science-sunday-hero.png',
  },

  // NEW: UI elements
  {
    name: 'sws-logo-icon-v2',
    type: 'ui' as const,
    subject: `Lab coat emoji 🥼 recreation in clean pixel art.

EXACT SPECIFICATIONS:
- Base: Standard white lab coat emoji shape - EXACTLY like 🥼
- Size: Fill 90% of canvas (larger than current)
- Details:
  * Clean white coat with visible collar
  * Two visible pockets at standard positions
  * Three buttons down the center
  * Subtle purple (#9333ea) stitching on pocket edges (barely visible)
  * Tiny cyan (#06b6d4) highlight on middle button only
- Style: 95% standard emoji, 5% SwS branding
- Background: Transparent
- Quality: Clean 16-bit pixel art, works at 32x32 and 64x64
- IMPORTANT: Should be immediately recognizable as the lab coat emoji`,
    path: 'ui/sws-logo-icon-v2.png',
    size: '512x512' as const,
  },
  {
    name: 'loading-spinner',
    type: 'ui' as const,
    subject:
      'Rotating DNA double helix structure as a loading animation. Simple, clean design that can be animated. Molecular structure with clear definition.',
    path: 'ui/loading-spinner.png',
  },
  {
    name: '404-error',
    type: 'ui' as const,
    subject:
      'Friendly robot character floating in space looking lost but helpful. Cute, approachable design with speech bubble saying "Let\'s find what you\'re looking for!" Welcoming error page.',
    path: 'ui/404-error.png',
  },
];

// Main execution
async function main() {
  console.log('🚀 SwS Image Generation Pipeline');
  console.log('================================\n');

  const baseDir = path.join(process.cwd(), 'src/assets/images');

  for (const item of imageQueue) {
    const outputPath = path.join(baseDir, item.path);

    // Check if already exists
    try {
      await fs.access(outputPath);
      console.log(`⏭️  Skipping ${item.name} (already exists)`);
      continue;
    } catch {
      // File doesn't exist, generate it
    }

    const prompt = createSwSPrompt(item.subject, item.type);

    try {
      const size = (item as any).size || '1024x1024';
      await generateImage(prompt, outputPath, size);
      // Add delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`Failed to generate ${item.name}:`, error);
    }
  }

  console.log('\n✨ Image generation complete!');
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { generateImage, createSwSPrompt };
