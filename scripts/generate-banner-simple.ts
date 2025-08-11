import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const MODEL = 'gpt-image-1';  // GPT-4o image model
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function generateSimpleBanner() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not found');
  }

  const openai = new OpenAI({
    apiKey,
    organization: ORGANIZATION,
  });

  // Simpler, more direct prompt
  const prompt = `Website banner with large clear text "SMARTER WITH SCIENCE" in white letters on dark background. Cyberpunk style with purple and cyan neon glow effects around the text. Simple and clean design.`;

  console.log('🎨 Generating Simple Banner with GPT-4o...');
  console.log('Using simplified prompt for faster generation');

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt,
      size: '1024x1024',  // Smaller size for faster generation
      quality: 'low',     // Low quality for testing
      n: 1,
    });

    console.log('Response received!');
    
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

    const outputPath = path.join(process.cwd(), 'src/assets/images/hero/sws-banner-simple.png');
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, buffer);

    console.log('✅ Banner saved to:', outputPath);
    console.log('\n🎉 Success! Now you can generate the full banner.');

  } catch (error: any) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('API Response:', error.response.data);
    }
    process.exit(1);
  }
}

generateSimpleBanner().catch(console.error);