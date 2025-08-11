import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

interface ResizeOptions {
  inputPath: string;
  outputPath: string;
  width?: number;
  height?: number;
  fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
}

async function resizeImage(options: ResizeOptions): Promise<void> {
  const { inputPath, outputPath, width, height, fit = 'cover' } = options;

  try {
    await sharp(inputPath).resize(width, height, { fit }).toFile(outputPath);

    console.log(`✅ Resized ${inputPath} to ${width}x${height} -> ${outputPath}`);
  } catch (error) {
    console.error(`❌ Error resizing image:`, error);
    throw error;
  }
}

// Example usage for resizing logos
async function resizeLogos() {
  const logoIcon = path.join(process.cwd(), 'src/assets/images/ui/sws-logo-icon.png');
  const mainBanner = path.join(process.cwd(), 'src/assets/images/hero/sws-main-banner.png');

  // Resize logo icon to standard sizes
  await resizeImage({
    inputPath: logoIcon,
    outputPath: logoIcon.replace('.png', '-32x32.png'),
    width: 32,
    height: 32,
  });

  // Resize main banner to hero dimensions
  await resizeImage({
    inputPath: mainBanner,
    outputPath: mainBanner.replace('.png', '-hero.png'),
    width: 1920,
    height: 1080,
    fit: 'cover',
  });
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  resizeLogos().catch(console.error);
}

export { resizeImage };
