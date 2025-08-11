import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import fetch from 'node-fetch';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Use GPT-4o image model (gpt-image-1) instead of DALL-E 3
const MODEL = 'gpt-image-1';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function generateBanner4o() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not found in environment variables');
  }

  const openai = new OpenAI({
    apiKey,
    organization: ORGANIZATION,
  });

  // Optimized prompt for GPT-4o - clearer, more direct instructions
  const prompt = `Professional website banner for "Smarter with Science". 

TEXT (MOST IMPORTANT):
- Display "SMARTER WITH SCIENCE" in large, bold, perfectly clear letters
- Text must be centered and highly readable
- White/silver text with purple (#9333ea) and cyan (#06b6d4) neon glow
- Text takes up 50% of center area

STYLE:
- Cyberpunk aesthetic with hopeful, utopian feel
- Dark space background (#0a0a0a) with purple nebula clouds
- DNA helixes and molecular structures as decorative elements
- Circuit patterns mixed with organic neural networks
- Purple and cyan energy particles around the text

COMPOSITION:
- Widescreen banner format
- Text is the absolute focal point
- Scientific elements frame but don't obscure text
- Smooth fade to black at edges
- Professional, high-impact design

The text "SMARTER WITH SCIENCE" must be perfectly clear and readable.`;

  console.log('🎨 Generating Homepage Banner with GPT-4o Model...\n');
  console.log('Key features:');
  console.log('  ✓ Using GPT-4o image model (gpt-image-1)');
  console.log('  ✓ Cyberpunk utopian aesthetic');
  console.log('  ✓ "SMARTER WITH SCIENCE" text prominently displayed');
  console.log('  ✓ Purple (#9333ea) and cyan (#06b6d4) color scheme');
  console.log('  ✓ Optimized for text clarity and readability\n');

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt,
      size: '1536x1024',
      quality: 'medium',  // Balance between speed and quality
      n: 1,
    });

    // GPT-4o returns base64 encoded images instead of URLs
    const imageData = response.data[0];
    let buffer: Buffer;

    if (imageData.url) {
      // If URL is provided (might happen in some cases)
      console.log('📥 Downloading image from URL...');
      const imageResponse = await fetch(imageData.url);
      buffer = await imageResponse.buffer();
    } else if (imageData.b64_json) {
      // Handle base64 encoded image
      console.log('📥 Processing base64 encoded image...');
      buffer = Buffer.from(imageData.b64_json, 'base64');
    } else {
      throw new Error('No image data received from OpenAI');
    }

    // Save as v4 banner
    const outputPath = path.join(process.cwd(), 'src/assets/images/hero/sws-banner-v4.png');

    // Ensure directory exists
    await fs.mkdir(path.dirname(outputPath), { recursive: true });

    await fs.writeFile(outputPath, buffer);

    console.log('✅ Image saved to:', outputPath);

    // Also save a backup with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(process.cwd(), `src/assets/images/hero/sws-banner-v4-${timestamp}.png`);
    await fs.writeFile(backupPath, buffer);
    console.log('📁 Backup saved:', backupPath);

    console.log('\n🎉 Homepage Banner V4 generated successfully with GPT-4o!');
    console.log('\n📋 Next steps:');
    console.log('1. Update index.astro to use sws-banner-v4.png');
    console.log('2. Test text readability and clarity');
    console.log('3. Verify cyberpunk aesthetic matches brand');
    console.log('4. Check edge blending with website background');
  } catch (error) {
    console.error('❌ Error generating image:', error);
    if (error.response) {
      console.error('API Response:', error.response.data);
    }
    process.exit(1);
  }
}

// Run the generation
generateBanner4o().catch(console.error);