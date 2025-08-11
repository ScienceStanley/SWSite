import { chromium } from 'playwright';
import fs from 'fs/promises';
import path from 'path';

interface ScreenshotOptions {
  name: string;
  url: string;
  fullPage?: boolean;
  viewport?: { width: number; height: number };
}

// Pages to capture
const PAGES_TO_TEST: ScreenshotOptions[] = [
  { name: 'homepage', url: '/', fullPage: true },
  { name: 'about', url: '/about', fullPage: true },
  { name: 'projects', url: '/projects', fullPage: true },
  { name: 'project-detail', url: '/projects/edna-youth-explorers', fullPage: true },
  { name: 'pods', url: '/pods', fullPage: true },
  { name: 'science-sunday', url: '/science-sunday', fullPage: true },
  { name: 'contact', url: '/contact', fullPage: true },

  // Mobile views
  { name: 'homepage-mobile', url: '/', fullPage: true, viewport: { width: 375, height: 667 } },
  { name: 'projects-mobile', url: '/projects', fullPage: true, viewport: { width: 375, height: 667 } },

  // Tablet views
  { name: 'homepage-tablet', url: '/', fullPage: true, viewport: { width: 768, height: 1024 } },
  { name: 'projects-tablet', url: '/projects', fullPage: true, viewport: { width: 768, height: 1024 } },
];

async function captureScreenshots() {
  console.log('🎭 Starting visual testing with Playwright...\n');

  const browser = await chromium.launch();
  const screenshotsDir = path.join(process.cwd(), 'tests/visual/screenshots');

  // Create screenshots directory
  await fs.mkdir(screenshotsDir, { recursive: true });

  for (const pageConfig of PAGES_TO_TEST) {
    try {
      console.log(`📸 Capturing ${pageConfig.name}...`);

      const context = await browser.newContext({
        viewport: pageConfig.viewport || { width: 1920, height: 1080 },
      });

      const page = await context.newPage();

      // Navigate to page
      await page.goto(`http://localhost:4321${pageConfig.url}`, {
        waitUntil: 'networkidle',
      });

      // Wait a bit for animations to settle
      await page.waitForTimeout(1000);

      // Take screenshot
      const screenshotPath = path.join(screenshotsDir, `${pageConfig.name}.png`);
      await page.screenshot({
        path: screenshotPath,
        fullPage: pageConfig.fullPage,
      });

      console.log(`✅ Saved: ${pageConfig.name}.png`);

      await context.close();
    } catch (error) {
      console.error(`❌ Failed to capture ${pageConfig.name}:`, error);
    }
  }

  await browser.close();

  console.log('\n✨ Visual testing complete!');
  console.log(`Screenshots saved to: ${screenshotsDir}`);

  // Generate HTML report
  await generateHTMLReport(screenshotsDir);
}

async function generateHTMLReport(screenshotsDir: string) {
  const screenshots = await fs.readdir(screenshotsDir);
  const imageFiles = screenshots.filter((f) => f.endsWith('.png'));

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SwS Visual Test Report</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      background: #0a0a0a;
      color: #e5ecf6;
      margin: 0;
      padding: 20px;
    }
    h1 {
      color: #9333ea;
      text-align: center;
      margin-bottom: 40px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 20px;
      max-width: 1400px;
      margin: 0 auto;
    }
    .screenshot {
      background: rgba(147, 51, 234, 0.1);
      border: 1px solid rgba(147, 51, 234, 0.3);
      border-radius: 8px;
      overflow: hidden;
      transition: all 0.3s ease;
    }
    .screenshot:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 40px rgba(147, 51, 234, 0.3);
    }
    .screenshot h3 {
      margin: 0;
      padding: 15px;
      background: rgba(147, 51, 234, 0.2);
      color: #06b6d4;
      font-size: 1.1rem;
    }
    .screenshot img {
      width: 100%;
      height: auto;
      display: block;
    }
    .timestamp {
      text-align: center;
      color: #9ca3af;
      margin-top: 40px;
    }
  </style>
</head>
<body>
  <h1>SwS Website Visual Test Report</h1>
  <div class="grid">
    ${imageFiles
      .map(
        (file) => `
    <div class="screenshot">
      <h3>${file.replace('.png', '').replace(/-/g, ' ').toUpperCase()}</h3>
      <img src="screenshots/${file}" alt="${file}" loading="lazy">
    </div>
    `
      )
      .join('')}
  </div>
  <p class="timestamp">Generated on ${new Date().toLocaleString()}</p>
</body>
</html>
  `;

  const reportPath = path.join(process.cwd(), 'tests/visual/report.html');
  await fs.writeFile(reportPath, html);
  console.log(`\n📊 HTML report generated: ${reportPath}`);
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  captureScreenshots().catch(console.error);
}

export { captureScreenshots };
