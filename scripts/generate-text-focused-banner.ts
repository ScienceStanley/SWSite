import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

const MODEL = 'gpt-image-1';  // GPT-4o for better text rendering
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function generateTextFocusedBanner() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY not found');

  const openai = new OpenAI({ apiKey, organization: ORGANIZATION });

  const prompt = `Create a website banner with text as the absolute focal point in pixel art Studio Ghibli style.

TEXT LAYOUT (MOST CRITICAL):
- Line 1: "SMARTER" - HUGE letters, centered, taking up 40% of image height
- Line 2: "with Science" - Below SMARTER, smaller but clear
- "Science" word should be glowing with cyan (#06b6d4) light effect
- Text must be PERFECTLY READABLE and the main focus

VISUAL STYLE:
- 16-32 bit pixel art style (detailed but still pixelated)
- Studio Ghibli warmth and charm
- Dark background (#0a0a0a) that blends with website
- Subtle pixel art elements framing the text (not competing with it)

BACKGROUND ELEMENTS (subtle, don't distract from text):
- Soft purple (#9333ea) and cyan (#06b6d4) particle effects around edges
- Faint DNA helixes and molecular structures as decorative borders
- Gentle gradient from dark center to darker edges
- Small twinkling stars or data points scattered subtly
- Maybe silhouettes of scientists/community at bottom, very small

COLOR SPECIFICATIONS:
- "SMARTER": White/cream with soft purple glow outline
- "with": Soft white
- "Science": Bright cyan (#06b6d4) with strong glow effect
- Background: Dark (#0a0a0a) fading to pure black at edges
- Accent elements: Purple and cyan but muted

COMPOSITION:
- Widescreen banner format
- Text takes up 60-70% of center space
- Text is ABSOLUTELY the focal point
- Clean, professional, impactful
- Must blend seamlessly with dark website background

The text "SMARTER with Science" must be crystal clear, perfectly centered, and dominate the image.`;

  console.log('🎨 Generating Text-Focused Banner...\n');
  console.log('Layout: SMARTER (huge) with Science (below, glowing)');
  console.log('Style: Pixel art with text as absolute focus\n');

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt,
      size: '1536x1024',
      quality: 'high',
      n: 1,
    });

    const imageData = response.data[0];
    const buffer = imageData.b64_json 
      ? Buffer.from(imageData.b64_json, 'base64')
      : await (await fetch(imageData.url!)).buffer();

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const outputPath = path.join(process.cwd(), 'src/assets/images/hero/text-banner-pixel.png');
    const backupPath = path.join(process.cwd(), `src/assets/images/hero/text-banner-pixel-${timestamp}.png`);

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, buffer);
    await fs.writeFile(backupPath, buffer);

    console.log('✅ Text-focused banner saved to:', outputPath);
    console.log('📁 Backup saved:', backupPath);
    console.log('\n🎉 Banner generated with SMARTER prominently displayed!');
    console.log('\nNext: Update index.astro to use text-banner-pixel.png');

  } catch (error: any) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

generateTextFocusedBanner().catch(console.error);