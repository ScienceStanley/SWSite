import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import fetch from 'node-fetch';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const MODEL = 'dall-e-3';
const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function generateTextBannerV2() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not found in environment variables');
  }

  const openai = new OpenAI({
    apiKey,
    organization: ORGANIZATION,
  });

  const prompt = `Create a homepage banner with "Smarter with Science" text in pixel art Studio Ghibli style with seamless dark background integration.

CRITICAL TEXT REQUIREMENTS:
- "SMARTER" - VERY LARGE, bold, on top line
- "with Science" - Below, with "Science" emphasized with special color/glow
- Text should take up 60% of the image space
- Must be crystal clear and highly readable
- Pixel art lettering in warm Studio Ghibli style

TEXT STYLING:
- "SMARTER": Huge, warm cream color (#FFF8E7) with soft purple glow
- "with": Smaller, subtle, soft white
- "Science": Bold, emphasized with bright cyan (#06b6d4) or purple (#9333ea) glow
- All text should have soft glowing outlines for readability

BACKGROUND INTEGRATION:
- Dark background (#0a0a0a to #1a1a1a) matching website
- Soft gradient transitions at edges
- Glowing border/frame effect that blends into darkness
- Vignette effect fading to pure black at edges
- Subtle purple/cyan aurora-like glow around text area

VISUAL STYLE:
- 16-bit pixel art aesthetic
- Studio Ghibli warmth and magic
- Soft, dreamlike quality with glowing elements
- Smooth integration with dark website theme

COLOR PALETTE:
- Background: Deep black (#0a0a0a) fading to dark purple/teal
- Text: Warm cream with purple/cyan accents
- Glow effects: Soft purple (#B794F4) and cyan (#9DECF9)
- Border/transition: Gradient from glow colors to black

BACKGROUND ELEMENTS (very subtle):
- Floating magical particles around text
- DNA helixes as faint glowing ribbons
- Soft constellation patterns
- Gentle mist/fog effects at edges
- Bioluminescent spores or fireflies
- All elements should fade to black at borders

COMPOSITION:
- Text centered with "SMARTER" prominent on top
- "with Science" below with emphasis on "Science"
- Wide banner format (16:9)
- Smooth gradient border blending to black
- Vignette effect for seamless website integration
- Text area has subtle glow halo

BORDER TREATMENT:
- Soft glowing frame that fades outward
- Gradient from content to pure black
- No hard edges - everything blends smoothly
- Aurora-like color transitions at borders

MOOD:
- Magical science wonder
- Warm and inviting
- Professional yet whimsical
- Seamlessly integrated with dark theme
- Like a glowing title card in a Ghibli film

TECHNICAL:
- Perfect for dark background website
- Edges must blend seamlessly to black
- Text must be large and ultra-readable
- Emphasis on "Science" word visibility`;

  console.log('🎨 Generating improved homepage banner v2...\n');
  console.log('Features: Larger text, better background integration, Science emphasis\n');

  try {
    const response = await openai.images.generate({
      model: MODEL,
      prompt,
      size: '1792x1024',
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

    // Save as v2 text banner
    const outputPath = path.join(process.cwd(), 'src/assets/images/hero/sws-text-banner-v2.png');

    // Ensure directory exists
    await fs.mkdir(path.dirname(outputPath), { recursive: true });

    await fs.writeFile(outputPath, buffer);

    console.log('✅ Image saved to:', outputPath);

    // Also save a backup with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(process.cwd(), `src/assets/images/hero/sws-text-banner-v2-${timestamp}.png`);
    await fs.writeFile(backupPath, buffer);
    console.log('📁 Backup saved');

    console.log('\n🎉 Homepage banner v2 generated successfully!');
    console.log('Improvements:');
    console.log('  - Larger "SMARTER" text on top');
    console.log('  - "Science" emphasized with special color/glow');
    console.log('  - Seamless dark background integration');
    console.log('  - Soft glowing borders that blend into site');
  } catch (error) {
    console.error('❌ Error generating image:', error);
    if (error.response) {
      console.error('API Response:', error.response.data);
    }
    process.exit(1);
  }
}

// Run the generation
generateTextBannerV2().catch(console.error);
