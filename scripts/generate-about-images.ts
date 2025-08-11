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

async function generateImage(prompt: string, filename: string) {
  try {
    console.log(`🎨 Generating ${filename}...`);
    
    const response = await openai.images.generate({
      model: 'gpt-image-1',
      prompt: prompt,
      n: 1,
      size: '1024x1024',
      quality: 'high',
    });

    const imageData = response.data[0];
    const outputPath = path.join(__dirname, '../src/assets/images/about', filename);
    
    // Ensure directory exists
    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Handle both URL and base64 responses
    let buffer: Buffer;
    
    if (imageData.b64_json) {
      buffer = Buffer.from(imageData.b64_json, 'base64');
    } else if (imageData.url) {
      const imageResponse = await fetch(imageData.url);
      buffer = Buffer.from(await imageResponse.arrayBuffer());
    } else {
      throw new Error('No image data in response');
    }
    
    fs.writeFileSync(outputPath, buffer);
    console.log(`✅ ${filename} saved successfully`);
    
  } catch (error) {
    console.error(`❌ Error generating ${filename}:`, error);
  }
}

async function generateAllImages() {
  // Mission Network Visualization
  await generateImage(
    `Pixel art in Studio Ghibli style: A vibrant decentralized network visualization showing diverse scientists and community members as glowing nodes connected by flowing energy lines. Each node shows a different person - young student, elderly researcher, parent with child, artist, engineer - all working on science projects. The connections pulse with purple (#9333ea) and cyan (#06b6d4) light. No central hub, just organic interconnections. Background is dark space with stars. 16-bit pixel art style with warm, inviting feel. Theme: "No gatekeepers, everyone connected equally"`,
    'mission-network.png'
  );

  // Values Pillars Illustration
  await generateImage(
    `Pixel art in Studio Ghibli style: Five majestic glowing pillars supporting a thriving community platform above. Each pillar has a unique symbol - microscope for rigor, joined hands for inclusion, globe for global perspective, gear for action, rocket for future. The platform above shows a diverse community of people doing science together. Pillars glow with purple (#9333ea) and cyan (#06b6d4) gradients. Warm sunlight bathes the scene. 16-bit pixel art with magical, uplifting atmosphere. Theme: "Values as the foundation of community science"`,
    'values-pillars.png'
  );

  // Pods Interconnection Diagram
  await generateImage(
    `Pixel art in Studio Ghibli style: Multiple floating bio-pods or cells, each containing 3-5 people working on different scientific projects. The pods are semi-transparent spheres with different activities visible inside - one has marine research, another has computers and data, another has plants and ecology. Pods are connected by bridges of light and data streams in purple (#9333ea) and cyan (#06b6d4). Background shows a vast network extending to horizon. 16-bit pixel art with sense of autonomy yet connection. Theme: "Independent teams, shared mission"`,
    'pods-network.png'
  );

  console.log('✨ All images generated successfully!');
}

generateAllImages();