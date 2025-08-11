import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

const MODEL = 'gpt-image-1';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

interface HeroImage {
  name: string;
  filename: string;
  prompt: string;
}

const heroes: HeroImage[] = [
  {
    name: 'About Page Hero',
    filename: 'about-hero-pixel.png',
    prompt: `Pixel art community gathering in warm Studio Ghibli style. 16-bit. Wide scene showing diverse scientists and community members in a cozy open lab/community center. Warm lighting, plants everywhere, people collaborating at different stations. Some using microscopes, others discussing at whiteboards, children learning. Purple and cyan accent lights from tech. Sunset through large windows.`
  },
  {
    name: 'Pods Hero',
    filename: 'pods-hero-pixel.png',
    prompt: `Pixel art showing multiple cozy research pods/spaces. Studio Ghibli warmth. 16-bit style. Floating or connected bubble-like lab spaces, each with different research themes visible. One pod has ocean research, another has plants/agriculture, another has computers/AI. Warm lighting in each pod. Purple and cyan connecting energy between pods. Community feel.`
  },
  {
    name: 'Science Sunday Hero',
    filename: 'science-sunday-pixel.png',
    prompt: `Pixel art Sunday afternoon science gathering. Studio Ghibli cozy style. 16-bit. Community center or park setting with multiple activity stations. Families doing experiments together, telescopes set up, someone teaching coding, kids with magnifying glasses. Golden hour lighting. "SCIENCE SUNDAY" text integrated naturally. Purple and cyan accents.`
  },
  {
    name: 'Research Blog Hero',
    filename: 'research-hero-pixel.png',
    prompt: `Pixel art cozy library/study scene. Studio Ghibli style. 16-bit pixels. Warm reading nook with bookshelves, someone writing in journal, laptop with research papers, floating holographic data visualizations. Warm lamp lighting, plants, coffee mug. Purple and cyan glowing elements from screens. Scholarly but inviting atmosphere.`
  },
  {
    name: 'Contact Page Hero',
    filename: 'contact-hero-pixel.png',
    prompt: `Pixel art welcoming community hub entrance. Studio Ghibli warmth. 16-bit style. Front of a cozy science community center with open doors, warm light spilling out. People arriving and greeting each other. Bulletin board with events, mailbox, welcome sign. Garden elements. Purple and cyan accent lighting. Inviting, accessible feeling.`
  }
];

async function generateHeroImages() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY not found');

  const openai = new OpenAI({ apiKey, organization: ORGANIZATION });

  for (const hero of heroes) {
    console.log(`\n🎨 Generating: ${hero.name}`);
    console.log('Style: Pixel art, Studio Ghibli warmth');
    
    try {
      const response = await openai.images.generate({
        model: MODEL,
        prompt: hero.prompt,
        size: '1536x1024',  // Wider for hero images
        quality: 'medium',
        n: 1,
      });

      const imageData = response.data[0];
      const buffer = imageData.b64_json 
        ? Buffer.from(imageData.b64_json, 'base64')
        : await (await fetch(imageData.url!)).buffer();

      const outputPath = path.join(process.cwd(), 'src/assets/images/hero', hero.filename);
      await fs.mkdir(path.dirname(outputPath), { recursive: true });
      await fs.writeFile(outputPath, buffer);

      console.log(`✅ Saved: ${hero.filename}`);
      
      // Small delay between requests
      await new Promise(resolve => setTimeout(resolve, 3000));
      
    } catch (error: any) {
      console.error(`❌ Error generating ${hero.name}:`, error.message);
    }
  }

  console.log('\n🎉 All hero images generated!');
  console.log('\nNext: Update page files to use new pixel art heroes');
}

generateHeroImages().catch(console.error);