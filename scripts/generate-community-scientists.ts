import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env') });

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error('❌ OPENAI_API_KEY not found in environment variables');
  process.exit(1);
}

const openai = new OpenAI({
  apiKey: apiKey,
  organization: 'org-07BiNaHjJt3OGQ9NMraO2e3X',
});

async function generateCommunityScientistsImage() {
  try {
    console.log('🎨 Generating community scientists image...');
    
    const prompt = `Pixel art in Studio Ghibli style, wide banner format: A diverse group of scientists and community members gathered around a large table in a warm, inviting community space. The table is covered with laptops, scientific equipment, plants, microscopes, and colorful charts. People of different ages and backgrounds are collaborating - some pointing at data on screens, others sketching ideas, a child looking through a microscope with wonder. Warm sunlight streams through large windows. The atmosphere is joyful, collaborative, and productive. Include elements like: potted plants, coffee mugs, notebooks, small robots, DNA models, solar panels sketches, and community maps. Color palette: warm purples (#9333ea), bright cyans (#06b6d4), golden sunlight, with touches of green from plants. 16-bit pixel art style with that magical Ghibli warmth and detail. The scene should capture the essence of "science for everyone, by everyone" - democratic, accessible, and community-driven.`;

    const response = await openai.images.generate({
      model: 'gpt-image-1',
      prompt: prompt,
      n: 1,
      size: '1536x1024',
      quality: 'high',
    });

    console.log('✅ Image generated successfully');
    
    const imageData = response.data[0];
    const outputPath = path.join(__dirname, '../src/assets/images/hero/community-scientists.png');
    
    // Handle both URL and base64 responses
    let buffer: Buffer;
    
    if (imageData.b64_json) {
      console.log('📦 Processing base64 response...');
      buffer = Buffer.from(imageData.b64_json, 'base64');
    } else if (imageData.url) {
      console.log('🌐 Downloading from URL...');
      const imageResponse = await fetch(imageData.url);
      buffer = Buffer.from(await imageResponse.arrayBuffer());
    } else {
      throw new Error('No image data in response');
    }
    
    fs.writeFileSync(outputPath, buffer);
    console.log(`📁 Image saved to: ${outputPath}`);
    console.log('✨ Community scientists image ready!');
    
  } catch (error) {
    console.error('❌ Error generating image:', error);
    process.exit(1);
  }
}

generateCommunityScientistsImage();