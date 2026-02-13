const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function scrapeInstagramImages() {
  console.log('🚀 Instagram Image Scraper with Login Support\n');
  console.log('This script will:');
  console.log('  1. Open Instagram in a browser');
  console.log('  2. Handle cookie consent');
  console.log('  3. Wait for you to log in (if needed)');
  console.log('  4. Navigate to the profile');
  console.log('  5. Scroll and collect all image URLs\n');
  
  const browser = await chromium.launch({ 
    headless: false,
    slowMo: 100
  });
  
  // Use persistent context to save login session
  const userDataDir = path.join(__dirname, '../output/browser-data');
  if (!fs.existsSync(userDataDir)) {
    fs.mkdirSync(userDataDir, { recursive: true });
  }
  
  const context = await browser.newContext({
    viewport: { width: 1400, height: 900 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    locale: 'en-US'
  });
  
  const page = await context.newPage();
  
  try {
    console.log('📱 Navigating to Instagram...');
    await page.goto('https://www.instagram.com/', { 
      waitUntil: 'domcontentloaded',
      timeout: 60000 
    });
    
    await page.waitForTimeout(2000);
    
    // Handle cookie consent
    console.log('🍪 Checking for cookie consent...');
    try {
      // Try different cookie button selectors
      const cookieSelectors = [
        'button:has-text("Allow all cookies")',
        'button:has-text("Accept")',
        'button:has-text("Alle Cookies erlauben")',
        'button:has-text("Allow essential and optional cookies")',
        'button[class*="aOOlW"]' // Instagram's cookie button class
      ];
      
      for (const selector of cookieSelectors) {
        try {
          const button = page.locator(selector).first();
          if (await button.isVisible({ timeout: 2000 })) {
            console.log('   Accepting cookies...');
            await button.click();
            await page.waitForTimeout(1500);
            break;
          }
        } catch (e) {
          // Try next selector
        }
      }
    } catch (e) {
      console.log('   No cookie dialog found or already accepted');
    }
    
    await page.waitForTimeout(1000);
    
    // Check if we need to log in
    console.log('🔐 Checking login status...');
    const isLoginPage = await page.locator('input[name="username"]').isVisible({ timeout: 3000 }).catch(() => false);
    
    if (isLoginPage) {
      console.log('\n' + '='.repeat(60));
      console.log('⚠️  LOGIN REQUIRED');
      console.log('='.repeat(60));
      console.log('\nInstagram requires you to log in to view this profile.');
      console.log('Please log in manually in the browser window that just opened.');
      console.log('\nAfter logging in successfully:');
      console.log('  - You should see the Instagram home feed');
      console.log('  - The script will automatically continue\n');
      
      // Wait for login to complete (wait for home feed or profile)
      console.log('⏳ Waiting for you to log in...\n');
      
      try {
        await page.waitForFunction(() => {
          // Check if we're logged in by looking for common logged-in elements
          const homeLink = document.querySelector('a[href="/"]');
          const searchBar = document.querySelector('input[placeholder*="Search"]');
          const profileLinks = document.querySelectorAll('a[href*="/"]');
          return (homeLink && profileLinks.length > 5) || searchBar !== null;
        }, { timeout: 180000 }); // 3 minutes to log in
        
        console.log('✅ Login detected!\n');
        await page.waitForTimeout(2000);
      } catch (e) {
        console.log('⏱️  Timeout waiting for login. Continuing anyway...\n');
      }
    } else {
      console.log('✅ Already logged in or no login required\n');
    }
    
    // Navigate to the profile
    console.log('🎯 Navigating to profile: nanas__artistry...');
    await page.goto('https://www.instagram.com/nanas__artistry/', {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });
    
    await page.waitForTimeout(3000);
    
    // Wait for images to load
    console.log('⏳ Waiting for profile content to load...');
    try {
      await page.waitForSelector('img[src*="cdninstagram"]', { timeout: 10000 });
      console.log('✅ Content loaded!\n');
    } catch (e) {
      console.log('⚠️  Warning: Content may not have loaded properly\n');
    }
    
    await page.waitForTimeout(2000);
    
    // Start collecting images
    const imageUrls = new Set();
    let previousCount = 0;
    let noNewImagesCount = 0;
    const maxScrolls = 30;
    
    console.log('📸 Starting to collect images...\n');
    console.log('='.repeat(60));
    
    for (let i = 0; i < maxScrolls; i++) {
      // Collect all image URLs currently visible
      const currentImages = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        const urls = [];
        
        imgs.forEach(img => {
          // Get both src and srcset
          const sources = [img.src];
          
          if (img.srcset) {
            const srcsetUrls = img.srcset.split(',').map(s => s.trim().split(' ')[0]);
            sources.push(...srcsetUrls);
          }
          
          sources.forEach(src => {
            if (src && 
                src.includes('cdninstagram') && 
                !src.includes('rsrc.php') &&
                !src.includes('s150x150') &&
                !src.includes('s320x320') &&
                (src.includes('/v/t51') || src.includes('scontent'))) {
              urls.push(src);
            }
          });
        });
        
        return urls;
      });
      
      // Add to our set (clean URLs)
      currentImages.forEach(url => {
        const cleanUrl = url.split('?')[0];
        imageUrls.add(cleanUrl);
      });
      
      const newCount = imageUrls.size;
      const newInThisScroll = newCount - previousCount;
      
      console.log(`Scroll ${(i + 1).toString().padStart(2, ' ')}/${maxScrolls}: ${newCount.toString().padStart(3, ' ')} total images (+${newInThisScroll.toString().padStart(2, ' ')} new)`);
      
      // Check if we found new images
      if (newCount === previousCount) {
        noNewImagesCount++;
        if (noNewImagesCount >= 5) {
          console.log('\n✓ No new images found after 5 scrolls. Stopping.\n');
          break;
        }
      } else {
        noNewImagesCount = 0;
      }
      
      previousCount = newCount;
      
      // Scroll down
      await page.evaluate(() => {
        window.scrollBy({
          top: window.innerHeight * 0.75,
          behavior: 'smooth'
        });
      });
      
      // Wait for new content
      await page.waitForTimeout(2000);
      
      // Occasionally scroll up to trigger lazy loading
      if (i % 5 === 0 && i > 0) {
        await page.evaluate(() => window.scrollBy({ top: -400, behavior: 'smooth' }));
        await page.waitForTimeout(500);
        await page.evaluate(() => window.scrollBy({ top: 400, behavior: 'smooth' }));
        await page.waitForTimeout(1500);
      }
    }
    
    // Scroll to top and collect again
    console.log('🔝 Scrolling to top for final collection...');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
    await page.waitForTimeout(2000);
    
    // Scroll back down
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
    await page.waitForTimeout(2000);
    
    // Final collection
    console.log('📸 Final image collection...');
    const finalImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      const urls = [];
      
      imgs.forEach(img => {
        const sources = [img.src];
        if (img.srcset) {
          const srcsetUrls = img.srcset.split(',').map(s => s.trim().split(' ')[0]);
          sources.push(...srcsetUrls);
        }
        
        sources.forEach(src => {
          if (src && 
              src.includes('cdninstagram') && 
              !src.includes('rsrc.php') &&
              !src.includes('s150x150') &&
              !src.includes('s320x320') &&
              (src.includes('/v/t51') || src.includes('scontent'))) {
            urls.push(src);
          }
        });
      });
      
      return urls;
    });
    
    finalImages.forEach(url => {
      const cleanUrl = url.split('?')[0];
      imageUrls.add(cleanUrl);
    });
    
    // Convert to array and sort
    const allImageUrls = Array.from(imageUrls).sort();
    
    console.log('\n' + '='.repeat(60));
    console.log('✅ SCRAPING COMPLETE');
    console.log('='.repeat(60));
    console.log(`\n📊 Total unique post images found: ${allImageUrls.length}\n`);
    
    if (allImageUrls.length === 0) {
      console.log('⚠️  WARNING: No images were found!\n');
      console.log('This might mean:');
      console.log('  1. The profile is private and you need to follow it');
      console.log('  2. The profile has no posts');
      console.log('  3. Instagram blocked the automated access');
      console.log('  4. You need to log in\n');
      
      const screenshotPath = path.join(__dirname, '../output/instagram_debug.png');
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`📸 Debug screenshot saved to: ${screenshotPath}\n`);
    }
    
    // Save results
    const outputDir = path.join(__dirname, '../output');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const data = {
      profile: 'nanas__artistry',
      scrapedAt: new Date().toISOString(),
      totalImages: allImageUrls.length,
      imageUrls: allImageUrls
    };
    
    // Save with timestamp
    const outputFile = path.join(outputDir, `instagram_images_${timestamp}.json`);
    const outputTxt = path.join(outputDir, `instagram_images_${timestamp}.txt`);
    
    fs.writeFileSync(outputFile, JSON.stringify(data, null, 2));
    fs.writeFileSync(outputTxt, allImageUrls.join('\n'));
    
    // Save to standard location
    const standardJsonFile = path.join(outputDir, 'instagram_image_urls.json');
    const standardTxtFile = path.join(outputDir, 'instagram_image_urls.txt');
    fs.writeFileSync(standardJsonFile, JSON.stringify(data, null, 2));
    fs.writeFileSync(standardTxtFile, allImageUrls.join('\n'));
    
    console.log('💾 Results saved to:');
    console.log(`   - ${outputFile}`);
    console.log(`   - ${outputTxt}`);
    console.log(`   - ${standardJsonFile}`);
    console.log(`   - ${standardTxtFile}\n`);
    
    if (allImageUrls.length > 0) {
      console.log('📋 All Image URLs:');
      console.log('='.repeat(60));
      allImageUrls.forEach((url, index) => {
        console.log(`${(index + 1).toString().padStart(3, ' ')}. ${url}`);
      });
      console.log('='.repeat(60));
    }
    
    return allImageUrls;
    
  } catch (error) {
    console.error('\n❌ Error occurred:', error.message);
    
    try {
      const screenshotPath = path.join(__dirname, '../output/instagram_error.png');
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`📸 Error screenshot saved to: ${screenshotPath}`);
    } catch (e) {
      console.log('Could not save error screenshot');
    }
    
    throw error;
  } finally {
    console.log('\n⏳ Closing browser in 5 seconds...');
    await page.waitForTimeout(5000);
    await browser.close();
    rl.close();
  }
}

// Run the scraper
console.log('Starting Instagram Image Scraper...\n');
scrapeInstagramImages()
  .then(urls => {
    console.log(`\n✅ Successfully scraped ${urls.length} images!`);
    process.exit(0);
  })
  .catch(error => {
    console.error(`\n❌ Scraping failed: ${error.message}`);
    process.exit(1);
  });
