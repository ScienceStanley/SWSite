import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

const MODEL = 'gpt-image-1';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

interface ProjectImage {
  name: string;
  filename: string;
  prompt: string;
}

const projects: ProjectImage[] = [
  {
    name: 'eDNA Youth Explorers',
    filename: 'edna-youth-pixel.png',
    prompt: `Pixel art illustration in warm Studio Ghibli style showing children exploring ocean science. 16-bit pixel art. Scene: Kids on a beach collecting water samples, with one child looking through a portable microscope. Warm sunset lighting, ocean in background. Include DNA helix visualization floating above water. Purple and cyan accents. Cozy, educational atmosphere.`
  },
  {
    name: 'Clean Air Classrooms',
    filename: 'clean-air-pixel.png',
    prompt: `Pixel art classroom scene in Studio Ghibli style. 16-bit pixels. Students building DIY air quality sensors together. Warm afternoon light through windows. Teacher helping students. Visible air particles being measured. Plants in classroom. Purple and cyan LED lights on sensors. Cozy learning environment.`
  },
  {
    name: 'Music of Life',
    filename: 'music-of-life-pixel.png',
    prompt: `Pixel art showing DNA transforming into musical notes. Studio Ghibli warmth. 16-bit style. Scene: Person at computer with DNA sequence on screen, musical notes flowing out and forming beautiful patterns. Warm lighting, cozy studio setting. Purple and cyan glowing elements. Magical transformation feeling.`
  },
  {
    name: 'Time Bank',
    filename: 'time-bank-pixel.png',
    prompt: `Pixel art community marketplace scene. Studio Ghibli style warmth. 16-bit pixels. Diverse people exchanging skills - scientist teaching child, artist drawing for researcher, programmer helping elder. Warm community center setting. Clock imagery integrated. Purple and cyan accent colors. Collaborative atmosphere.`
  }
];

async function generateProjectImages() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY not found');

  const openai = new OpenAI({ apiKey, organization: ORGANIZATION });

  for (const project of projects) {
    console.log(`\n🎨 Generating: ${project.name}`);
    console.log('Style: Pixel art, Studio Ghibli warmth');
    
    try {
      const response = await openai.images.generate({
        model: MODEL,
        prompt: project.prompt,
        size: '1024x1024',
        quality: 'medium',
        n: 1,
      });

      const imageData = response.data[0];
      const buffer = imageData.b64_json 
        ? Buffer.from(imageData.b64_json, 'base64')
        : await (await fetch(imageData.url!)).buffer();

      const outputPath = path.join(process.cwd(), 'src/assets/images/projects', project.filename);
      await fs.mkdir(path.dirname(outputPath), { recursive: true });
      await fs.writeFile(outputPath, buffer);

      console.log(`✅ Saved: ${project.filename}`);
      
      // Small delay between requests
      await new Promise(resolve => setTimeout(resolve, 2000));
      
    } catch (error: any) {
      console.error(`❌ Error generating ${project.name}:`, error.message);
    }
  }

  console.log('\n🎉 All project images generated!');
  console.log('\nNext steps:');
  console.log('1. Update projects.astro to use new pixel art images');
  console.log('2. Review visual consistency');
}

generateProjectImages().catch(console.error);