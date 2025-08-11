import { generateImage, createSwSPrompt } from './generate-images.js';
import path from 'path';
import fs from 'fs/promises';
import sharp from 'sharp';

// Specific images to generate
const newImages = [
  // Lab coat icon only - banner already done
  {
    name: 'sws-logo-icon-v2',
    type: 'ui' as const,
    subject: `Lab coat emoji 🥼 recreation in clean pixel art.

EXACT SPECIFICATIONS:
- Base: Standard white lab coat emoji shape - EXACTLY like 🥼
- Size: Fill 90% of canvas (larger than current)
- Details:
  * Clean white coat with visible collar
  * Two visible pockets at standard positions
  * Three buttons down the center
  * Subtle purple (#9333ea) stitching on pocket edges (barely visible)
  * Tiny cyan (#06b6d4) highlight on middle button only
- Style: 95% standard emoji, 5% SwS branding
- Background: Transparent
- Quality: Clean 16-bit pixel art, works at 32x32 and 64x64
- IMPORTANT: Should be immediately recognizable as the lab coat emoji`,
    path: 'ui/sws-logo-icon-v2.png',
    size: '1024x1024' as const,
    downscale: true, // Will downscale to 512x512 after generation
  },
];

async function main() {
  console.log('🚀 Generating new SwS images');
  console.log('================================\n');

  const baseDir = path.join(process.cwd(), 'src/assets/images');

  for (const item of newImages) {
    const outputPath = path.join(baseDir, item.path);

    console.log(`\n📸 Generating ${item.name}...`);

    const prompt = createSwSPrompt(item.subject, item.type);

    try {
      await generateImage(prompt, outputPath, item.size);

      // If upscale is requested, do it
      if (item.upscale) {
        console.log('🔍 Upscaling image to 2048x1152 (16:9)...');
        const upscaledPath = outputPath.replace('.png', '-upscaled.png');

        await sharp(outputPath)
          .resize(2048, 1152, {
            fit: 'cover',
            kernel: sharp.kernel.lanczos3,
          })
          .sharpen()
          .toFile(upscaledPath);

        // Replace original with upscaled version
        await fs.rename(upscaledPath, outputPath);
        console.log('✅ Upscaling complete');
      }

      // If downscale is requested, do it
      if ((item as any).downscale) {
        console.log('🔍 Downscaling image to 512x512...');
        const downscaledPath = outputPath.replace('.png', '-downscaled.png');

        await sharp(outputPath)
          .resize(512, 512, {
            fit: 'contain',
            background: { r: 0, g: 0, b: 0, alpha: 0 },
          })
          .toFile(downscaledPath);

        // Replace original with downscaled version
        await fs.rename(downscaledPath, outputPath);
        console.log('✅ Downscaling complete');
      }

      // For the icon, let's also copy it to replace the old one
      if (item.name === 'sws-logo-icon-v2') {
        const oldIconPath = path.join(baseDir, 'ui/sws-logo-icon.png');
        await fs.copyFile(outputPath, oldIconPath);
        console.log('✅ Replaced old icon with new version');
      }

      // Add delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`Failed to generate ${item.name}:`, error);
    }
  }

  console.log('\n✨ New image generation complete!');
}

// Run
main().catch(console.error);
