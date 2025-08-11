import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

const imageDirectories = ['src/assets/images/hero', 'src/assets/images/projects'];

async function optimizeImages() {
  console.log('🚀 Starting image optimization...\n');

  let totalSaved = 0;
  let imageCount = 0;

  for (const dir of imageDirectories) {
    const fullPath = path.join(process.cwd(), dir);

    try {
      const files = await fs.readdir(fullPath);
      const pngFiles = files.filter((f) => f.endsWith('.png') && !f.includes('2025-'));

      console.log(`📂 Processing ${dir}:`);

      for (const file of pngFiles) {
        const inputPath = path.join(fullPath, file);
        const stats = await fs.stat(inputPath);
        const originalSize = stats.size;

        // Skip if already optimized (small file)
        if (originalSize < 500000) {
          // 500KB
          console.log(`  ⏭️  ${file} - already optimized`);
          continue;
        }

        // Create optimized version
        const outputPath = inputPath.replace('.png', '-optimized.png');

        // Optimize with sharp
        await sharp(inputPath)
          .resize(1920, null, {
            withoutEnlargement: true,
            fit: 'inside',
          })
          .png({
            quality: 85,
            compressionLevel: 9,
            palette: true,
          })
          .toFile(outputPath);

        const newStats = await fs.stat(outputPath);
        const newSize = newStats.size;
        const saved = originalSize - newSize;
        const savedPercent = ((saved / originalSize) * 100).toFixed(1);

        // Replace original with optimized version
        await fs.rename(outputPath, inputPath);

        console.log(
          `  ✅ ${file}: ${(originalSize / 1024 / 1024).toFixed(2)}MB → ${(newSize / 1024 / 1024).toFixed(2)}MB (saved ${savedPercent}%)`
        );

        totalSaved += saved;
        imageCount++;
      }
    } catch (error) {
      console.error(`Error processing ${dir}:`, error);
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log(`✨ Optimization complete!`);
  console.log(`📊 Optimized ${imageCount} images`);
  console.log(`💾 Total saved: ${(totalSaved / 1024 / 1024).toFixed(2)}MB`);
}

optimizeImages().catch(console.error);
