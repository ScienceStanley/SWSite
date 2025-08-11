import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

const MODEL = 'gpt-image-1';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function generatePixelSimple() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY not found');

  const openai = new OpenAI({ apiKey, organization: ORGANIZATION });

  // Simpler, more focused prompt
  const prompt = `Pixel art banner for "SMARTER WITH SCIENCE" in warm Studio Ghibli style. Show diverse scientists working together in a cozy lab with sunset lighting. Include purple and cyan accent lights. 16-bit pixel art style. Text clearly visible at top.`;

  console.log('🎨 Generating Simple Pixel Banner...');

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt,
      size: '1024x1024',
      quality: 'medium',
      n: 1,
    });

    const imageData = response.data[0];
    const buffer = imageData.b64_json 
      ? Buffer.from(imageData.b64_json, 'base64')
      : await (await fetch(imageData.url!)).buffer();

    const outputPath = path.join(process.cwd(), 'src/assets/images/hero/pixel-banner-simple.png');
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, buffer);

    console.log('✅ Saved to:', outputPath);
  } catch (error: any) {
    console.error('❌ Error:', error.message);
  }
}

generatePixelSimple().catch(console.error);