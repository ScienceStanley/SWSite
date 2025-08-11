import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

const MODEL = 'gpt-image-1';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function generateQuickBanner() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY not found');

  const openai = new OpenAI({ apiKey, organization: ORGANIZATION });

  const prompt = `Simple pixel art banner. Large text "SMARTER" centered. Below it "with Science" in cyan glow. Dark background. Clear readable text.`;

  console.log('🎨 Quick Banner Generation...');

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt,
      size: '1024x1024',
      quality: 'low',
      n: 1,
    });

    const imageData = response.data[0];
    const buffer = imageData.b64_json 
      ? Buffer.from(imageData.b64_json, 'base64')
      : await (await fetch(imageData.url!)).buffer();

    const outputPath = path.join(process.cwd(), 'src/assets/images/hero/smarter-text-banner.png');
    await fs.writeFile(outputPath, buffer);
    console.log('✅ Saved!');

  } catch (error: any) {
    console.error('❌ Error:', error.message);
  }
}

generateQuickBanner().catch(console.error);