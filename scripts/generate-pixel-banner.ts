import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const MODEL = 'gpt-image-1';  // GPT-4o for better pixel art
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function generatePixelBanner() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not found in environment variables');
  }

  const openai = new OpenAI({
    apiKey,
    organization: ORGANIZATION,
  });

  const prompt = `Create a warm pixel art banner in Studio Ghibli style for "Smarter with Science" website.

STYLE:
- 16-32 bit pixel art (more detailed than 8-bit, less than full resolution)
- Studio Ghibli warmth and character design
- Cozy, inviting atmosphere like Howl's Moving Castle meets cyberpunk

SCENE COMPOSITION:
- Wide banner format showing a collaborative science workspace
- Center: Diverse group of 4-5 pixel art characters working together
  * Young person with spiky hair working on laptop (like image 1)
  * Scientist in white coat examining samples
  * Community member with notebook taking notes
  * Child looking through microscope with wonder
- Background: Warm sunset through large windows of a cozy lab
- NVIDIA-style server rack glowing softly with green/blue lights
- Plants and nature elements integrated throughout (hanging plants, windowsill garden)

TEXT:
- "SMARTER WITH SCIENCE" in warm, readable pixel font
- Positioned at top or integrated naturally into scene
- Soft glow effect around text

COLOR PALETTE:
- Primary: Purple (#9333ea) and cyan (#06b6d4) as accent lights
- Warm tones: Golden sunset light, orange/amber glows
- Cozy browns and wood tones for furniture
- Soft greens from plants
- Characters in varied warm clothing colors

DETAILS TO INCLUDE:
- DNA helix as decorative element (maybe on a poster)
- Molecular structures floating as holograms
- Books and research papers scattered warmly
- Coffee mugs and snacks (community feeling)
- Circuit patterns subtly integrated in floor or walls
- Warm lighting from both sunset and tech elements

MOOD:
- Collaborative, warm, inviting
- Science as a community activity
- Wonder and discovery
- Cozy workspace where innovation happens
- "Your friendly neighborhood science lab" feeling`;

  console.log('🎨 Generating Pixel Art Homepage Banner...\n');
  console.log('Style: Studio Ghibli pixel art');
  console.log('Theme: Warm community science workspace');
  console.log('Palette: Purple/cyan with warm sunset tones\n');

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt,
      size: '1536x1024',
      quality: 'high',
      n: 1,
    });

    const imageData = response.data[0];
    let buffer: Buffer;

    if (imageData.url) {
      console.log('📥 Downloading from URL...');
      const fetch = (await import('node-fetch')).default;
      const imageResponse = await fetch(imageData.url);
      buffer = await imageResponse.buffer();
    } else if (imageData.b64_json) {
      console.log('📥 Processing base64 image...');
      buffer = Buffer.from(imageData.b64_json, 'base64');
    } else {
      throw new Error('No image data received');
    }

    // Save with timestamp for versioning
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const outputPath = path.join(process.cwd(), 'src/assets/images/hero/pixel-banner.png');
    const backupPath = path.join(process.cwd(), `src/assets/images/hero/pixel-banner-${timestamp}.png`);

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, buffer);
    await fs.writeFile(backupPath, buffer);

    console.log('✅ Pixel art banner saved to:', outputPath);
    console.log('📁 Backup saved:', backupPath);
    console.log('\n🎉 Pixel art homepage banner generated successfully!');
    console.log('\nNext: Update index.astro to use pixel-banner.png');

  } catch (error: any) {
    console.error('❌ Error generating image:', error.message);
    if (error.response) {
      console.error('API Response:', error.response.data);
    }
    process.exit(1);
  }
}

generatePixelBanner().catch(console.error);