import { chromium } from 'playwright';
import path from 'path';

async function analyzeHomepage() {
  console.log('🔍 Analyzing homepage for banner design...\n');

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
  });

  const page = await context.newPage();

  // Navigate to homepage
  await page.goto('http://localhost:4321', {
    waitUntil: 'networkidle',
  });

  // Wait for page to fully load
  await page.waitForTimeout(2000);

  // Get background color of body
  const backgroundColor = await page.evaluate(() => {
    const body = document.body;
    const styles = window.getComputedStyle(body);
    return styles.backgroundColor;
  });

  // Get hero section details
  const heroDetails = await page.evaluate(() => {
    const hero = document.querySelector('#hero');
    if (!hero) return null;

    const styles = window.getComputedStyle(hero);
    return {
      backgroundColor: styles.backgroundColor,
      backgroundImage: styles.backgroundImage,
      padding: styles.padding,
      height: hero.clientHeight,
      width: hero.clientWidth,
    };
  });

  // Capture screenshot
  const screenshotPath = path.join(process.cwd(), 'homepage-analysis.png');
  await page.screenshot({
    path: screenshotPath,
    fullPage: false,
  });

  console.log('📊 Homepage Analysis Results:');
  console.log('==============================');
  console.log(`Background Color: ${backgroundColor}`);
  console.log(`Hero Section:`, heroDetails);
  console.log(`\n📸 Screenshot saved to: ${screenshotPath}`);

  console.log('\n🎨 Design Requirements for New Banner:');
  console.log('----------------------------------------');
  console.log('1. Background must fade to:', backgroundColor || 'rgb(10, 10, 10)');
  console.log('2. Text alignment: Perfectly centered and straight');
  console.log('3. Border elements: Scientific patterns that fade to black');
  console.log('4. Text hierarchy: "SMARTER" large on top, "with Science" below');
  console.log('5. Color emphasis on "Science" word');

  await browser.close();
}

analyzeHomepage().catch(console.error);
