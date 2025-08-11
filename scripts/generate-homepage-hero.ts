import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import fetch from 'node-fetch';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const MODEL = 'dall-e-3';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function generateHomepageHero() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not found in environment variables');
  }

  const openai = new OpenAI({
    apiKey,
    organization: ORGANIZATION,
  });

  const prompt = `Create a stunning cosmic-to-molecular journey banner in cyberpunk utopian pixel art style.

VISUAL JOURNEY (left to right):
- Left side: Deep space with purple nebulae and cyan stars
- Center: Transition zone where cosmic meets molecular, swirling energy patterns
- Right side: Molecular structures, DNA helixes, atomic orbitals

COLOR PALETTE:
- Primary: Purple (#9333ea) and cyan (#06b6d4)  
- Background: Deep black (#0a0a0a) with gradient transitions
- Accents: Bioluminescent glows, particle effects

STYLE:
- 16-bit pixel art with modern rendering
- Studio Ghibli-inspired warmth and wonder
- No text, pure visual storytelling
- Organic tech fusion
- Subtle animation-ready elements

COMPOSITION:
- Wide banner format (16:9 aspect ratio)
- Smooth gradient transitions
- Balanced visual weight
- Clear focal points
- Beautiful negative space usage

MOOD: Wonder, discovery, the beauty of science from cosmos to cells`;

  console.log('🚀 Generating new homepage hero banner...\n');
  console.log('Prompt:', prompt.substring(0, 200) + '...\n');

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

    // Save to hero directory
    const outputPath = path.join(process.cwd(), 'src/assets/images/hero/cosmic-molecular-journey.png');

    // Ensure directory exists
    await fs.mkdir(path.dirname(outputPath), { recursive: true });

    await fs.writeFile(outputPath, buffer);

    console.log('✅ Image saved to:', outputPath);
    console.log('\n🎨 Homepage hero banner generated successfully!');

    // Also save a backup with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(process.cwd(), `src/assets/images/hero/cosmic-molecular-journey-${timestamp}.png`);
    await fs.writeFile(backupPath, buffer);
    console.log('📁 Backup saved to:', backupPath);
  } catch (error) {
    console.error('❌ Error generating image:', error);
    if (error.response) {
      console.error('API Response:', error.response.data);
    }
    process.exit(1);
  }
}

// Run the generation
generateHomepageHero().catch(console.error);
