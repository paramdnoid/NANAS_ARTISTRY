const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function scrapeInstagramImages() {
  console.log('Starting Instagram image scraper...');
  
  const browser = await chromium.launch({ 
    headless: false,  // Show browser so you can see what's happening
    slowMo: 100 // Slow down actions a bit
  });
  
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });
  
  const page = await context.newPage();
  
  try {
    console.log('Navigating to Instagram page...');
    await page.goto('https://www.instagram.com/nanas__artistry/', { 
      waitUntil: 'networkidle',
      timeout: 60000 
    });
    
    // Wait for page to load
    console.log('Waiting for content to load...');
    await page.waitForTimeout(3000);
    
    // Set to store unique image URLs
    const imageUrls = new Set();
    let previousCount = 0;
    let noNewImagesCount = 0;
    const maxScrolls = 25;
    
    console.log('\nStarting to scroll and collect images...\n');
    
    for (let i = 0; i < maxScrolls; i++) {
      console.log(`Scroll ${i + 1}/${maxScrolls}`);
      
      // Collect all image URLs currently visible
      const currentImages = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        return imgs
          .map(img => img.src)
          .filter(src => {
            // Filter for actual post images
            return src && 
                   src.includes('cdninstagram') && 
                   !src.includes('profile') && 
                   !src.includes('avatar') &&
                   !src.includes('s150x150') && // Skip small profile pics
                   !src.includes('s320x320');   // Skip medium profile pics
          });
      });
      
      // Add to our set
      currentImages.forEach(url => imageUrls.add(url));
      
      console.log(`  Found ${imageUrls.size} unique images (${currentImages.length} in this view)`);
      
      // Check if we found new images
      if (imageUrls.size === previousCount) {
        noNewImagesCount++;
        console.log(`  No new images found (${noNewImagesCount} times in a row)`);
        
        // If we haven't found new images in 5 scrolls, we're probably at the end
        if (noNewImagesCount >= 5) {
          console.log('\nNo new images found after 5 scrolls. Stopping.');
          break;
        }
      } else {
        noNewImagesCount = 0;
      }
      
      previousCount = imageUrls.size;
      
      // Scroll down
      await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
      });
      
      // Wait for new content to load
      await page.waitForTimeout(2000);
      
      // Scroll up a bit and back down to trigger lazy loading
      if (i % 3 === 0) {
        await page.evaluate(() => {
          window.scrollBy(0, -500);
        });
        await page.waitForTimeout(500);
        await page.evaluate(() => {
          window.scrollBy(0, 500);
        });
        await page.waitForTimeout(1000);
      }
    }
    
    // Final collection
    console.log('\nDoing final image collection...');
    const finalImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return imgs
        .map(img => img.src)
        .filter(src => {
          return src && 
                 src.includes('cdninstagram') && 
                 !src.includes('profile') && 
                 !src.includes('avatar') &&
                 !src.includes('s150x150') &&
                 !src.includes('s320x320');
        });
    });
    
    finalImages.forEach(url => imageUrls.add(url));
    
    // Convert to array and sort
    const allImageUrls = Array.from(imageUrls).sort();
    
    console.log('\n' + '='.repeat(60));
    console.log('SCRAPING COMPLETE');
    console.log('='.repeat(60));
    console.log(`\nTotal unique post images found: ${allImageUrls.length}\n`);
    
    // Save to file
    const outputDir = path.join(__dirname, '../output');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const outputFile = path.join(outputDir, 'instagram_image_urls.json');
    const outputTxt = path.join(outputDir, 'instagram_image_urls.txt');
    
    // Save as JSON
    fs.writeFileSync(outputFile, JSON.stringify({
      profile: 'nanas__artistry',
      scrapedAt: new Date().toISOString(),
      totalImages: allImageUrls.length,
      imageUrls: allImageUrls
    }, null, 2));
    
    // Save as plain text (one URL per line)
    fs.writeFileSync(outputTxt, allImageUrls.join('\n'));
    
    console.log(`Results saved to:`);
    console.log(`  - ${outputFile}`);
    console.log(`  - ${outputTxt}`);
    console.log('\nAll Image URLs:');
    console.log('='.repeat(60));
    allImageUrls.forEach((url, index) => {
      console.log(`${(index + 1).toString().padStart(3, ' ')}. ${url}`);
    });
    
    return allImageUrls;
    
  } catch (error) {
    console.error('Error occurred:', error);
    throw error;
  } finally {
    console.log('\nClosing browser in 5 seconds...');
    await page.waitForTimeout(5000);
    await browser.close();
  }
}

// Run the scraper
scrapeInstagramImages()
  .then(urls => {
    console.log(`\n✓ Successfully scraped ${urls.length} images`);
    process.exit(0);
  })
  .catch(error => {
    console.error('\n✗ Scraping failed:', error);
    process.exit(1);
  });
