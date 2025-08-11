import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import fetch from 'node-fetch';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Always use GPT-4o image model for better text rendering
const MODEL = 'gpt-image-1';  // GPT-4o image model
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function generateBannerV3() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not found in environment variables');
  }

  const openai = new OpenAI({
    apiKey,
    organization: ORGANIZATION,
  });

  const prompt = `Create a website homepage banner with text "SMARTER with Science" in pixel art Studio Ghibli style, optimized for dark background website.

CRITICAL TEXT REQUIREMENTS:
- Line 1: "SMARTER" - EXTREMELY LARGE, perfectly centered, straight horizontal alignment
- Line 2: "with Science" - Below SMARTER, "with" in soft white, "Science" in bright cyan with glow
- Text takes up 70% of image center area
- Pixel art lettering, warm Studio Ghibli aesthetic
- Text must be PERFECTLY STRAIGHT and CENTERED (no tilting or angles)

BACKGROUND & BORDER DESIGN:
- EDGES: Must fade to pure black rgb(10,10,10) for seamless website integration
- BORDER ELEMENTS (arranged around text, not overlapping):
  * DNA double helixes as glowing ribbons on left side
  * Molecular structures floating on right side  
  * Constellation patterns in top corners
  * Circuit board patterns in bottom corners
  * All border elements in purple (#9333ea) and cyan (#06b6d4)
  * Elements get progressively darker toward edges
- CENTER: Darker area behind text for maximum readability
- Use vignette effect - darker at edges, slightly lighter in center

COLOR SPECIFICATIONS:
- "SMARTER": Warm cream (#FFF8E7) with soft purple glow outline
- "with": Soft white (#E0E0E0)
- "Science": Bright cyan (#06b6d4) with strong glow effect
- Border science elements: Purple (#9333ea) and cyan (#06b6d4)
- Background gradient: From dark center to pure black edges rgb(10,10,10)

VISUAL STYLE:
- 16-bit pixel art with Studio Ghibli warmth
- Clean, professional, readable
- Science elements are decorative borders, not main focus
- Smooth gradient transitions to black edges
- No hard edges - everything blends smoothly outward

COMPOSITION:
- Widescreen format (1536x1024 pixels)
- Text perfectly centered in image
- Science border elements frame the text without crowding
- 20% border area on all sides for fade-to-black transition
- Symmetrical and balanced layout

QUALITY REQUIREMENTS:
- Ultra-sharp text rendering
- Perfect horizontal alignment (no tilting!)
- Seamless edge blending to rgb(10,10,10)
- High contrast text for maximum readability
- Professional website header quality

The final image should look like a glowing title floating in space with scientific elements as a decorative border, all seamlessly integrated into a dark website background.`;

  console.log('🎨 Generating Homepage Banner V3...\n');
  console.log('Key improvements:');
  console.log('  ✓ Perfect text alignment (straight and centered)');
  console.log('  ✓ Science-themed border elements');
  console.log('  ✓ Seamless fade to black edges rgb(10,10,10)');
  console.log('  ✓ "Science" word emphasized with cyan glow');
  console.log('  ✓ 70% text size for maximum impact\n');

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt,
      size: '1536x1024',  // GPT-4o supported size
      quality: 'high',  // GPT-4o quality setting
      n: 1,
    });

    const imageUrl = response.data[0].url;

    if (!imageUrl) {
      throw new Error('No image URL received from OpenAI');
    }

    console.log('📥 Downloading image...');
    const imageResponse = await fetch(imageUrl);
    const buffer = await imageResponse.buffer();

    // Save as v3 banner
    const outputPath = path.join(process.cwd(), 'src/assets/images/hero/sws-banner-v3.png');

    // Ensure directory exists
    await fs.mkdir(path.dirname(outputPath), { recursive: true });

    await fs.writeFile(outputPath, buffer);

    console.log('✅ Image saved to:', outputPath);

    // Also save a backup with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(process.cwd(), `src/assets/images/hero/sws-banner-v3-${timestamp}.png`);
    await fs.writeFile(backupPath, buffer);
    console.log('📁 Backup saved');

    console.log('\n🎉 Homepage Banner V3 generated successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Update index.astro to use sws-banner-v3.png');
    console.log('2. Run optimization script');
    console.log('3. Test on all device sizes');
    console.log('4. Verify text alignment and background integration');
  } catch (error) {
    console.error('❌ Error generating image:', error);
    if (error.response) {
      console.error('API Response:', error.response.data);
    }
    process.exit(1);
  }
}

// Run the generation
generateBannerV3().catch(console.error);
