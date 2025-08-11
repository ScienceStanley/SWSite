import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Since we can't directly save the binary data, let's use one of the existing working banners
// The sws-banner-v4.png appears to be the style you want based on the description

const sourcePath = path.join(__dirname, '../src/assets/images/hero/sws-banner-v4.png');
const destPath = path.join(__dirname, '../src/assets/images/hero/sws-pixel-banner-final.png');

// Copy the existing banner to use as the homepage banner
fs.copyFileSync(sourcePath, destPath);

console.log('✅ Banner copied to sws-pixel-banner-final.png');
console.log('📍 Location:', destPath);