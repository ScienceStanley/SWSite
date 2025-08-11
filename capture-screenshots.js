import puppeteer from 'puppeteer';

async function captureSwsScreenshots() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Set viewport to desktop size for consistent screenshots
  await page.setViewport({ width: 1440, height: 900 });
  
  const baseUrl = 'http://localhost:4323';
  
  try {
    // 1. Homepage with new pixel banner
    console.log('Capturing homepage...');
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 2000));
    await page.screenshot({ path: 'homepage_pixel_art.png', fullPage: true });
    
    // 2. Projects page showing all 4 pixel art project cards
    console.log('Capturing projects page...');
    await page.goto(`${baseUrl}/projects`, { waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 2000));
    await page.screenshot({ path: 'projects_pixel_art.png', fullPage: true });
    
    // 3. About page with pixel art hero
    console.log('Capturing about page...');
    await page.goto(`${baseUrl}/about`, { waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 2000));
    await page.screenshot({ path: 'about_pixel_art.png', fullPage: true });
    
    // 4. Science Sunday page with pixel art hero
    console.log('Capturing Science Sunday page...');
    await page.goto(`${baseUrl}/science-sunday`, { waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 2000));
    await page.screenshot({ path: 'science_sunday_pixel_art.png', fullPage: true });
    
    console.log('All screenshots captured successfully!');
    
  } catch (error) {
    console.error('Error capturing screenshots:', error);
  } finally {
    await browser.close();
  }
}

captureSwsScreenshots();