import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import fetch from 'node-fetch';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const MODEL = 'dall-e-3';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function generateTextBanner() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not found in environment variables');
  }

  const openai = new OpenAI({
    apiKey,
    organization: ORGANIZATION,
  });

  const prompt = `Create a homepage banner with "Smarter with Science" text in pixel art Studio Ghibli style.

CRITICAL REQUIREMENTS:
- TEXT: "Smarter with Science" must be the dominant focal point
- Typography: Pixel art lettering in warm, friendly Studio Ghibli style
- Text should be large, clear, and perfectly readable
- Use warm, inviting colors like Ghibli films

VISUAL STYLE:
- 16-bit pixel art aesthetic
- Studio Ghibli warmth and whimsy
- Soft, dreamlike quality
- Organic, hand-crafted feel

COLOR PALETTE:
- Primary text: Warm white/cream (#FFF8E7) with soft glow
- Secondary accents: Soft purple (#B794F4) and gentle cyan (#9DECF9)
- Background: Warm gradient from deep teal to soft purple
- Atmospheric elements: Golden particles, soft blues

BACKGROUND ELEMENTS (subtle, don't overwhelm text):
- Floating scientific elements reimagined as Ghibli magic:
  * DNA helixes as floating ribbons
  * Molecules as glowing spirits/sprites
  * Atoms as tiny floating lanterns
  * Stars and cosmic dust
- Soft clouds or mist at the edges
- Gentle particle effects like fireflies
- Hint of a magical laboratory or forest setting

COMPOSITION:
- Text centered and prominent (takes up 40% of image)
- Wide banner format (16:9 aspect ratio)
- Clear hierarchy with text as hero
- Plenty of breathing room around text
- Background elements frame but don't compete

MOOD:
- Warm and inviting
- Sense of wonder and discovery
- Accessible, not intimidating
- Magical realism meets science
- Like entering a Ghibli film about scientists

TECHNICAL:
- High resolution for web banner
- Text must be crystal clear and readable
- Perfect for homepage hero section`;

  console.log('🎨 Generating new homepage banner with text...\n');
  console.log('Theme: Pixel art Studio Ghibli style with "Smarter with Science" text\n');

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt,
      size: '1792x1024',
      quality: 'hd',
      n: 1,
    });

    const imageUrl = response.data[0].url;

    if (!imageUrl) {
      throw new Error('No image URL received from OpenAI');
    }

    console.log('📥 Downloading image...');
    const imageResponse = await fetch(imageUrl);
    const buffer = await imageResponse.buffer();

    // Save as main text banner
    const outputPath = path.join(process.cwd(), 'src/assets/images/hero/sws-text-banner.png');

    // Ensure directory exists
    await fs.mkdir(path.dirname(outputPath), { recursive: true });

    await fs.writeFile(outputPath, buffer);

    console.log('✅ Image saved to:', outputPath);

    // Also save a backup with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(process.cwd(), `src/assets/images/hero/sws-text-banner-${timestamp}.png`);
    await fs.writeFile(backupPath, buffer);
    console.log('📁 Backup saved');

    console.log('\n🎉 Homepage text banner generated successfully!');
    console.log('The banner features "Smarter with Science" in warm Ghibli-style pixel art');
  } catch (error) {
    console.error('❌ Error generating image:', error);
    if (error.response) {
      console.error('API Response:', error.response.data);
    }
    process.exit(1);
  }
}

// Run the generation
generateTextBanner().catch(console.error);
