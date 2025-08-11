import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

const MODEL = 'gpt-image-1';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

interface IconImage {
  name: string;
  filename: string;
  prompt: string;
}

const icons: IconImage[] = [
  {
    name: 'Scientific Technology Consulting',
    filename: 'icon-tech-consulting.png',
    prompt: `Pixel art icon/illustration in Studio Ghibli style. 16-bit. Small scene showing a friendly consultant with laptop helping a scientist with data visualization on holographic display. Warm colors with purple and cyan tech glow. Cozy office setting. Square format for icon use.`
  },
  {
    name: 'Impact Research Incubation',
    filename: 'icon-research-incubation.png',
    prompt: `Pixel art icon showing a seedling growing in a lab beaker with community members nurturing it. Studio Ghibli warmth. 16-bit style. The plant has DNA helix stems and data leaves. Warm sunset light, purple and cyan glow from the beaker. Square format.`
  },
  {
    name: 'Builder Founder Support',
    filename: 'icon-builder-support.png',
    prompt: `Pixel art icon of diverse builders/makers working together around a table with tools, laptops, and prototypes. Studio Ghibli cozy style. 16-bit. Warm workshop atmosphere with purple and cyan accent lights. Collaborative energy. Square format.`
  },
  {
    name: 'Independent Researcher Programs',
    filename: 'icon-researcher-programs.png',
    prompt: `Pixel art icon showing a solo researcher at a cozy desk with books, telescope, and laptop. Studio Ghibli style. 16-bit. Warm lamp light, window showing stars. Purple and cyan glow from screen showing research network connections. Square format.`
  },
  {
    name: 'Discord Community',
    filename: 'discord-community-bg.png',
    prompt: `Pixel art wide banner showing vibrant online community gathering. Studio Ghibli warmth. 16-bit style. Multiple chat bubbles with science symbols, diverse pixel art avatars collaborating, Discord logo integrated naturally. Purple and cyan primary colors with warm community feeling. Banner format.`
  },
  {
    name: '404 Error Page',
    filename: '404-pixel.png',
    prompt: `Pixel art of a cute lost scientist character in a maze of equations and formulas. Studio Ghibli style. 16-bit. Character holding a map looking confused but optimistic. Warm lighting, purple and cyan glowing paths. Text "404" integrated playfully. Whimsical, not scary.`
  }
];

async function generateIcons() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY not found');

  const openai = new OpenAI({ apiKey, organization: ORGANIZATION });

  for (const icon of icons) {
    console.log(`\n🎨 Generating: ${icon.name}`);
    
    try {
      const response = await openai.images.generate({
        model: MODEL,
        prompt: icon.prompt,
        size: '1024x1024',
        quality: 'medium',
        n: 1,
      });

      const imageData = response.data[0];
      const buffer = imageData.b64_json 
        ? Buffer.from(imageData.b64_json, 'base64')
        : await (await fetch(imageData.url!)).buffer();

      const folder = icon.filename.includes('404') ? 'ui' : 
                     icon.filename.includes('discord') ? 'community' : 
                     'illustrations';
      
      const outputPath = path.join(process.cwd(), 'src/assets/images', folder, icon.filename);
      await fs.mkdir(path.dirname(outputPath), { recursive: true });
      await fs.writeFile(outputPath, buffer);

      console.log(`✅ Saved: ${folder}/${icon.filename}`);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
    } catch (error: any) {
      console.error(`❌ Error:`, error.message);
    }
  }

  console.log('\n🎉 All icons and illustrations generated!');
}

generateIcons().catch(console.error);