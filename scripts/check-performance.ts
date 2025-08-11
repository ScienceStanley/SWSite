import { chromium } from 'playwright';

async function checkPerformance() {
  console.log('🚀 Starting performance check...\n');

  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  // Start performance measurement
  await page.goto('http://localhost:4321', { waitUntil: 'networkidle' });

  // Get performance metrics
  const performanceTiming = await page.evaluate(() => {
    const timing = performance.timing;
    return {
      // Page load metrics
      domContentLoaded: timing.domContentLoadedEventEnd - timing.navigationStart,
      loadComplete: timing.loadEventEnd - timing.navigationStart,
      firstPaint: performance.getEntriesByName('first-paint')[0]?.startTime || 0,
      firstContentfulPaint: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0,

      // Network metrics
      dnsLookup: timing.domainLookupEnd - timing.domainLookupStart,
      tcpConnection: timing.connectEnd - timing.connectStart,
      request: timing.responseStart - timing.requestStart,
      response: timing.responseEnd - timing.responseStart,
      domProcessing: timing.domComplete - timing.domLoading,
    };
  });

  // Check image sizes
  const images = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs.map((img) => ({
      src: img.src.split('/').pop()?.split('?')[0] || 'unknown',
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      displayWidth: img.clientWidth,
      displayHeight: img.clientHeight,
      loaded: img.complete,
    }));
  });

  // Get page weight
  const resources = await page.evaluate(() =>
    performance.getEntriesByType('resource').map((r) => ({
      name: r.name.split('/').pop()?.split('?')[0] || 'unknown',
      size: (r as any).transferSize || 0,
      duration: r.duration,
    }))
  );

  const totalSize = resources.reduce((acc, r) => acc + r.size, 0);

  console.log('📊 Performance Metrics:');
  console.log('=======================');
  console.log(`⏱️  First Paint: ${performanceTiming.firstPaint.toFixed(0)}ms`);
  console.log(`⏱️  First Contentful Paint: ${performanceTiming.firstContentfulPaint.toFixed(0)}ms`);
  console.log(`⏱️  DOM Content Loaded: ${performanceTiming.domContentLoaded}ms`);
  console.log(`⏱️  Page Load Complete: ${performanceTiming.loadComplete}ms`);
  console.log(`📦 Total Page Weight: ${(totalSize / 1024 / 1024).toFixed(2)}MB`);

  console.log('\n📸 Image Analysis:');
  console.log('==================');
  images.forEach((img) => {
    if (img.naturalWidth > 0) {
      console.log(
        `- ${img.src}: ${img.naturalWidth}x${img.naturalHeight} (displayed: ${img.displayWidth}x${img.displayHeight})`
      );
    }
  });

  console.log('\n🎯 Performance Goals:');
  console.log('=====================');
  const goals = [
    { metric: 'First Contentful Paint', value: performanceTiming.firstContentfulPaint, target: 1000, unit: 'ms' },
    { metric: 'Page Load Complete', value: performanceTiming.loadComplete, target: 2000, unit: 'ms' },
    { metric: 'Total Page Weight', value: totalSize / 1024 / 1024, target: 3, unit: 'MB' },
  ];

  goals.forEach((goal) => {
    const passed = goal.value <= goal.target;
    const icon = passed ? '✅' : '❌';
    console.log(`${icon} ${goal.metric}: ${goal.value.toFixed(2)}${goal.unit} (target: <${goal.target}${goal.unit})`);
  });

  await browser.close();

  const allGoalsMet = goals.every((g) => g.value <= g.target);
  if (allGoalsMet) {
    console.log('\n🎉 All performance goals met!');
  } else {
    console.log('\n⚠️  Some performance goals not met. Consider optimization.');
  }
}

checkPerformance().catch(console.error);
