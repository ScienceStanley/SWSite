import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error('❌ OPENAI_API_KEY not found');
  process.exit(1);
}

const openai = new OpenAI({
  apiKey: apiKey,
  organization: 'org-07BiNaHjJt3OGQ9NMraO2e3X',
});

async function generatePodsImage() {
  try {
    console.log('🎨 Generating pods network image...');
    
    const response = await openai.images.generate({
      model: 'gpt-image-1',
      prompt: `Pixel art in Studio Ghibli style: Multiple floating bio-pods or cells, each containing 3-5 people working on different scientific projects. The pods are semi-transparent spheres with different activities visible inside - one has marine research, another has computers and data, another has plants and ecology. Pods are connected by bridges of light and data streams in purple (#9333ea) and cyan (#06b6d4). Background shows a vast network extending to horizon. 16-bit pixel art with sense of autonomy yet connection. Theme: "Independent teams, shared mission"`,
      n: 1,
      size: '1024x1024',
      quality: 'high',
    });

    const imageData = response.data[0];
    const outputPath = path.join(__dirname, '../src/assets/images/about/pods-network.png');
    
    let buffer: Buffer;
    if (imageData.b64_json) {
      buffer = Buffer.from(imageData.b64_json, 'base64');
    } else if (imageData.url) {
      const imageResponse = await fetch(imageData.url);
      buffer = Buffer.from(await imageResponse.arrayBuffer());
    } else {
      throw new Error('No image data');
    }
    
    fs.writeFileSync(outputPath, buffer);
    console.log('✅ Pods network image saved successfully');
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

generatePodsImage();