import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

const MODEL = 'gpt-image-1';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function generateSmarterBanner() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY not found');

  const openai = new OpenAI({ apiKey, organization: ORGANIZATION });

  // Simplified, clearer prompt
  const prompt = `Pixel art website banner. Text "SMARTER" in huge white letters centered. Below it smaller text "with Science" where "Science" glows cyan. Dark background. Subtle purple and cyan pixel decorations around edges. Text must be perfectly clear and readable. 16-bit pixel art style.`;

  console.log('🎨 Generating SMARTER Banner...');

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt,
      size: '1536x1024',
      quality: 'medium',
      n: 1,
    });

    const imageData = response.data[0];
    const buffer = imageData.b64_json 
      ? Buffer.from(imageData.b64_json, 'base64')
      : await (await fetch(imageData.url!)).buffer();

    const outputPath = path.join(process.cwd(), 'src/assets/images/hero/smarter-banner.png');
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, buffer);

    console.log('✅ Saved to:', outputPath);
    console.log('\nNext: Update homepage to use smarter-banner.png');

  } catch (error: any) {
    console.error('❌ Error:', error.message);
  }
}

generateSmarterBanner().catch(console.error);