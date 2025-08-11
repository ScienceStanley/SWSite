import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

async function takeScreenshots() {
  let browser;
  try {
    browser = await puppeteer.launch({ 
      headless: true,
      defaultViewport: { width: 1280, height: 800 }
    });
    
    const page = await browser.newPage();
    
    // Wait for the page to load completely
    await page.goto('http://localhost:4321', { waitUntil: 'networkidle2', timeout: 30000 });
    
    // Take full page desktop screenshot
    await page.screenshot({
      path: 'homepage-desktop-full.png',
      fullPage: true
    });
    console.log('✅ Desktop full page screenshot saved');
    
    // Take viewport desktop screenshot
    await page.screenshot({
      path: 'homepage-desktop-viewport.png',
      fullPage: false
    });
    console.log('✅ Desktop viewport screenshot saved');
    
    // Take mobile screenshot
    await page.setViewport({ width: 375, height: 812 });
    await page.screenshot({
      path: 'homepage-mobile-full.png',
      fullPage: true
    });
    console.log('✅ Mobile full page screenshot saved');
    
    // Take mobile viewport screenshot
    await page.screenshot({
      path: 'homepage-mobile-viewport.png',
      fullPage: false
    });
    console.log('✅ Mobile viewport screenshot saved');
    
  } catch (error) {
    console.error('❌ Error taking screenshots:', error.message);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

takeScreenshots();