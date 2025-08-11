import { chromium } from 'playwright';

async function testNavVisibility() {
  console.log('🔍 Testing navigation visibility...\n');

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    // Load page
    console.log('📄 Loading homepage...');
    await page.goto('http://localhost:4321', { waitUntil: 'networkidle' });

    // Check initial state
    const navExists = await page.locator('#header nav').count();
    console.log(`✓ Nav element exists: ${navExists > 0}`);

    const navVisible1 = await page.locator('#header nav').isVisible();
    console.log(`✓ Nav visible on load: ${navVisible1}`);

    // Check individual links
    const links = await page.locator('#header nav a').all();
    console.log(`✓ Number of nav links: ${links.length}`);

    // Get link texts
    for (let i = 0; i < links.length; i++) {
      const text = await links[i].textContent();
      const isVisible = await links[i].isVisible();
      console.log(`  - Link ${i + 1}: "${text?.trim()}" (visible: ${isVisible})`);
    }

    // Wait and check again
    console.log('\n⏱️  Waiting 2 seconds...');
    await page.waitForTimeout(2000);

    const navVisible2 = await page.locator('#header nav').isVisible();
    console.log(`✓ Nav still visible after 2s: ${navVisible2}`);

    // Check CSS states
    console.log('\n🎨 Checking computed styles...');
    const navStyles = await page.locator('#header nav').evaluate((el) => {
      const styles = window.getComputedStyle(el);
      return {
        display: styles.display,
        visibility: styles.visibility,
        opacity: styles.opacity,
        color: styles.color,
        width: styles.width,
        height: styles.height,
      };
    });
    console.log('Nav computed styles:', navStyles);

    // Check if any parent is hiding the nav
    const headerStyles = await page.locator('#header').evaluate((el) => {
      const styles = window.getComputedStyle(el);
      return {
        display: styles.display,
        visibility: styles.visibility,
        opacity: styles.opacity,
        overflow: styles.overflow,
      };
    });
    console.log('Header computed styles:', headerStyles);

    // Take debug screenshots
    console.log('\n📸 Taking debug screenshots...');
    await page.screenshot({ path: 'nav-debug-full.png', fullPage: false });

    // Highlight navigation for visibility
    await page.evaluate(() => {
      const nav = document.querySelector('#header nav');
      if (nav) {
        (nav as HTMLElement).style.border = '3px solid red';
        (nav as HTMLElement).style.background = 'rgba(255,0,0,0.1)';
      }
    });
    await page.screenshot({ path: 'nav-debug-highlighted.png', fullPage: false });

    // Check for any JavaScript errors
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        console.log('❌ Console error:', msg.text());
      }
    });

    // Final status
    console.log('\n📊 Final Status:');
    console.log(`Navigation ${navVisible2 ? '✅ IS VISIBLE' : '❌ IS NOT VISIBLE'}`);

    if (!navVisible2) {
      console.log('\n🔧 Debugging suggestions:');
      console.log('1. Check for CSS animations that hide elements');
      console.log('2. Look for JavaScript that modifies visibility');
      console.log('3. Verify z-index and overflow issues');
      console.log('4. Check parent element constraints');
    }
  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await browser.close();
  }
}

// Run the test
testNavVisibility().catch(console.error);
