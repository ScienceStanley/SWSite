import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import fetch from 'node-fetch';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const MODEL = 'dall-e-3';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

interface ProjectImage {
  name: string;
  filename: string;
  prompt: string;
}

const projectImages: ProjectImage[] = [
  {
    name: 'eDNA Youth Explorers',
    filename: 'edna-youth-new.png',
    prompt: `Young explorers on a bioluminescent beach collecting water samples at night in cyberpunk utopian pixel art style.

SCENE ELEMENTS:
- Setting: Beach at night with glowing plankton creating natural bioluminescence
- Characters: 3-4 diverse youth (ages 12-16) with scientific equipment
- Equipment: Test tubes, sampling containers, portable DNA sequencer device
- Atmosphere: Sense of wonder and discovery, excitement of young scientists

COLOR PALETTE:
- Primary: Purple (#9333ea) and cyan (#06b6d4) bioluminescent glows
- Beach: Dark sand with glowing water edges
- Sky: Deep starry night with subtle aurora effects
- Equipment: Sleek tech with LED indicators

STYLE:
- 16-bit pixel art with modern rendering
- Studio Ghibli-inspired warmth
- Focus on the wonder in the children's faces
- Organic tech fusion
- Beautiful particle effects from the plankton

COMPOSITION:
- Wide shot showing beach, water, and explorers
- Foreground: Kids collecting samples
- Background: Glowing ocean waves
- Clear focal points on both kids and bioluminescence`,
  },
  {
    name: 'Clean Air Classrooms',
    filename: 'clean-air-new.png',
    prompt: `Children in a bright classroom with visible air particles being cleaned by DIY sensors and plants in cyberpunk utopian pixel art style.

SCENE ELEMENTS:
- Setting: Modern classroom with large windows
- Characters: 5-6 diverse students working on air sensors
- Technology: DIY air quality sensors with displays, air purifying plants
- Visualization: Visible air particles being filtered (artistic representation)
- Atmosphere: Bright, healthy, productive learning environment

COLOR PALETTE:
- Primary: Purple (#9333ea) sensor displays, cyan (#06b6d4) clean air flows
- Classroom: Warm whites and light woods
- Sunlight: Golden rays showing particle movement
- Plants: Vibrant greens with bioluminescent accents

STYLE:
- 16-bit pixel art with soft edges
- Studio Ghibli-inspired warmth and optimism
- Visible air currents as artistic element
- Technology integrated naturally with plants
- Sunbeams revealing air quality improvement

COMPOSITION:
- Interior classroom view
- Students actively engaged with sensors
- Strategic plant placement
- Sunlight streaming through windows
- Balance of technology and nature`,
  },
  {
    name: 'Music of Life',
    filename: 'music-of-life-new.png',
    prompt: `DNA double helix transforming into musical notes and sound waves in cyberpunk utopian pixel art style.

VISUAL CONCEPT:
- Central element: DNA double helix spiraling upward
- Transformation: Helix gradually morphing into musical staff and notes
- Sound waves: Emanating from the transformation point
- Background: Abstract representation of genetic sequences as rhythms
- Atmosphere: Synesthetic blend of biology and music

COLOR PALETTE:
- DNA: Purple (#9333ea) strands with cyan (#06b6d4) base pairs
- Music notes: Gradient from purple to cyan with golden accents
- Sound waves: Translucent ripples in blues and purples
- Background: Deep black with subtle particle effects

STYLE:
- 16-bit pixel art with smooth gradients
- Abstract and conceptual design
- Flowing, organic movement
- Scientific accuracy meets artistic interpretation
- Mesmerizing visual rhythm

COMPOSITION:
- Vertical flow from bottom to top
- DNA at base, music at peak
- Circular sound waves expanding outward
- Dynamic diagonal movement
- Perfect balance of science and art`,
  },
  {
    name: 'Time Bank',
    filename: 'time-bank-new.png',
    prompt: `Community members exchanging glowing time crystals in a circular economy visualization in cyberpunk utopian pixel art style.

SCENE ELEMENTS:
- Setting: Community hub or marketplace
- Characters: 6-8 diverse people of different professions
- Central concept: Time crystals being exchanged between people
- Professions shown: Teacher, carpenter, programmer, chef, gardener, artist
- Visualization: Circular flow of time/skills around the community

COLOR PALETTE:
- Time crystals: Glowing purple (#9333ea) and cyan (#06b6d4)
- Community space: Warm earth tones with tech accents
- Character clothing: Varied but cohesive palette
- Energy flows: Translucent connecting lines between people

STYLE:
- 16-bit pixel art with crystal clarity
- Studio Ghibli community warmth
- Floating UI elements showing skills/time
- Holographic displays of exchanges
- Warm, inclusive atmosphere

COMPOSITION:
- Circular arrangement of people
- Central focal point of crystal exchange
- Visible skill icons above each person
- Flow lines showing exchange network
- Balanced, harmonious scene`,
  },
];

async function generateProjectImage(project: ProjectImage) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not found in environment variables');
  }

  const openai = new OpenAI({
    apiKey,
    organization: ORGANIZATION,
  });

  console.log(`\n🎨 Generating image for: ${project.name}`);
  console.log('Filename:', project.filename);

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt: project.prompt,
      size: '1024x1024',
      quality: 'hd',
      n: 1,
    });

    const imageUrl = response.data[0].url;

    if (!imageUrl) {
      throw new Error('No image URL received from OpenAI');
    }

    console.log('📥 Downloading image...');
    const imageResponse = await fetch(imageUrl);
    const buffer = await imageResponse.buffer();

    // Save to projects directory
    const outputPath = path.join(process.cwd(), 'src/assets/images/projects', project.filename);

    // Ensure directory exists
    await fs.mkdir(path.dirname(outputPath), { recursive: true });

    await fs.writeFile(outputPath, buffer);

    console.log('✅ Image saved to:', outputPath);

    // Also save a backup with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupName = project.filename.replace('.png', `-${timestamp}.png`);
    const backupPath = path.join(process.cwd(), 'src/assets/images/projects', backupName);
    await fs.writeFile(backupPath, buffer);
    console.log('📁 Backup saved');

    return true;
  } catch (error) {
    console.error(`❌ Error generating image for ${project.name}:`, error);
    return false;
  }
}

async function generateAllProjectImages() {
  console.log('🚀 Starting project image generation...');
  console.log(`📋 Generating ${projectImages.length} project images\n`);

  let successCount = 0;

  for (const project of projectImages) {
    const success = await generateProjectImage(project);
    if (success) {
      successCount++;
    }

    // Add delay between requests to avoid rate limiting
    if (projectImages.indexOf(project) < projectImages.length - 1) {
      console.log('\n⏳ Waiting 3 seconds before next image...');
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log(`✨ Project image generation complete!`);
  console.log(`📊 Generated ${successCount}/${projectImages.length} images successfully`);

  if (successCount < projectImages.length) {
    process.exit(1);
  }
}

// Run the generation
generateAllProjectImages().catch(console.error);
