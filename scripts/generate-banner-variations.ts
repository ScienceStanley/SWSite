import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

const MODEL = 'gpt-image-1';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

interface BannerVariation {
  name: string;
  filename: string;
  prompt: string;
}

const variations: BannerVariation[] = [
  {
    name: 'Typography Focus',
    filename: 'banner-typography.png',
    prompt: `Minimalist pixel art banner for website. Typography-focused design. The word "SMARTER" in massive bold pixel letters filling 50% of the image height, perfectly centered. Below it, "with Science" where "Science" has a bright cyan glow effect. Dark gradient background from #0a0a0a to black at edges. Subtle purple and cyan pixel particles floating around the text. 16-bit pixel art style. Text must be the absolute focal point and perfectly readable.`
  },
  {
    name: 'Ghibli Text',
    filename: 'banner-ghibli-text.png',
    prompt: `Studio Ghibli pixel art style banner. Huge text "SMARTER" in warm cream color with soft edges, taking up center of image. "with Science" below in smaller text, "Science" glowing with magical cyan light. Background: dark night sky with subtle purple nebula. Small pixel art stars twinkling. Warm feeling despite dark background. Text is 70% of the image focus. 16-bit detailed pixel art.`
  },
  {
    name: 'Clean Modern',
    filename: 'banner-clean.png',
    prompt: `Clean modern pixel art banner. "SMARTER" text enormous and centered in white/silver. "with Science" underneath, "Science" in bright cyan with neon glow. Pure dark background #0a0a0a. Minimal decorations - just subtle purple and cyan light rays emanating from the text. Ultra-readable, text-first design. 16-bit pixel art.`
  }
];

async function generateVariations() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY not found');

  const openai = new OpenAI({ apiKey, organization: ORGANIZATION });

  for (const variation of variations) {
    console.log(`\n🎨 Generating: ${variation.name}`);
    
    try {
      const response = await openai.images.generate({
        model: MODEL,
        prompt: variation.prompt,
        size: '1536x1024',
        quality: 'medium',
        n: 1,
      });

      const imageData = response.data[0];
      const buffer = imageData.b64_json 
        ? Buffer.from(imageData.b64_json, 'base64')
        : await (await fetch(imageData.url!)).buffer();

      const outputPath = path.join(process.cwd(), 'src/assets/images/hero', variation.filename);
      await fs.writeFile(outputPath, buffer);
      console.log(`✅ Saved: ${variation.filename}`);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
    } catch (error: any) {
      console.error(`❌ Error:`, error.message);
    }
  }

  console.log('\n🎉 All variations generated!');
  console.log('\nBanners created:');
  variations.forEach(v => console.log(`- ${v.filename}`));
  console.log('\nTest each one to find the best fit for the homepage.');
}

generateVariations().catch(console.error);