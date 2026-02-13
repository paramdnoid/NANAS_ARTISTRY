const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function scrapeInstagramImages() {
  console.log('Starting Instagram image scraper v2...');
  console.log('This script will open a browser window.');
  console.log('If Instagram asks you to log in, please log in manually.');
  console.log('The script will wait for you to complete the login.\n');
  
  const browser = await chromium.launch({ 
    headless: false,
    slowMo: 50
  });
  
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });
  
  const page = await context.newPage();
  
  try {
    console.log('Navigating to Instagram page...');
    await page.goto('https://www.instagram.com/nanas__artistry/', { 
      waitUntil: 'domcontentloaded',
      timeout: 60000 
    });
    
    // Wait for initial load
    await page.waitForTimeout(3000);
    
    // Check if we need to handle login/cookie dialog
    console.log('Checking for dialogs...');
    
    // Try to close cookie banner if it appears
    try {
      const cookieButton = page.locator('button:has-text("Allow all cookies"), button:has-text("Accept"), button:has-text("Allow essential and optional cookies")').first();
      if (await cookieButton.isVisible({ timeout: 2000 })) {
        console.log('Closing cookie dialog...');
        await cookieButton.click();
        await page.waitForTimeout(1000);
      }
    } catch (e) {
      console.log('No cookie dialog found');
    }
    
    // Check if login is required
    const isLoginPage = await page.locator('input[name="username"]').isVisible({ timeout: 3000 }).catch(() => false);
    
    if (isLoginPage) {
      console.log('\n' + '='.repeat(60));
      console.log('Instagram requires login to view this profile.');
      console.log('Please log in manually in the browser window.');
      console.log('The script will wait for 60 seconds for you to log in.');
      console.log('After logging in, navigate back to: https://www.instagram.com/nanas__artistry/');
      console.log('='.repeat(60) + '\n');
      
      // Wait for user to log in (wait for URL to change or for profile content)
      await page.waitForFunction(() => {
        return window.location.pathname.includes('nanas__artistry') && 
               document.querySelectorAll('img[src*="cdninstagram"]').length > 2;
      }, { timeout: 120000 }).catch(() => {
        console.log('Timeout waiting for login. Continuing anyway...');
      });
      
      await page.waitForTimeout(3000);
    }
    
    // Wait for images to load
    console.log('Waiting for profile images to load...');
    await page.waitForSelector('img[src*="cdninstagram"]', { timeout: 10000 }).catch(() => {
      console.log('Warning: Images may not have loaded properly');
    });
    
    await page.waitForTimeout(2000);
    
    // Set to store unique image URLs
    const imageUrls = new Set();
    let previousCount = 0;
    let noNewImagesCount = 0;
    const maxScrolls = 30;
    
    console.log('\nStarting to scroll and collect images...\n');
    
    for (let i = 0; i < maxScrolls; i++) {
      console.log(`Scroll ${i + 1}/${maxScrolls}`);
      
      // Collect all image URLs currently visible
      const currentImages = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        const urls = imgs
          .map(img => {
            // Get both src and srcset
            const src = img.src;
            const srcset = img.srcset;
            
            // Parse srcset to get highest quality image
            if (srcset) {
              const srcsetUrls = srcset.split(',').map(s => s.trim().split(' ')[0]);
              return srcsetUrls;
            }
            return [src];
          })
          .flat()
          .filter(src => {
            // Filter for actual post images
            return src && 
                   src.includes('cdninstagram') && 
                   !src.includes('rsrc.php') &&  // Skip Instagram UI resources
                   !src.includes('/v/t51.2885-15/') === false && // Include post images
                   !src.includes('s150x150') && 
                   !src.includes('s320x320') &&
                   (src.includes('/v/t51') || src.includes('scontent'));
          });
        
        return urls;
      });
      
      // Add to our set
      currentImages.forEach(url => {
        // Clean up URL parameters to avoid duplicates
        const cleanUrl = url.split('?')[0];
        imageUrls.add(cleanUrl);
      });
      
      const newCount = imageUrls.size;
      const newInThisScroll = newCount - previousCount;
      
      console.log(`  Total: ${newCount} unique images (+${newInThisScroll} new)`);
      
      // Check if we found new images
      if (newCount === previousCount) {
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
      
      previousCount = newCount;
      
      // Scroll down smoothly
      await page.evaluate(() => {
        window.scrollBy({
          top: window.innerHeight * 0.8,
          behavior: 'smooth'
        });
      });
      
      // Wait for new content to load
      await page.waitForTimeout(2000);
      
      // Every few scrolls, scroll up a bit to trigger lazy loading
      if (i % 4 === 0 && i > 0) {
        await page.evaluate(() => {
          window.scrollBy({
            top: -300,
            behavior: 'smooth'
          });
        });
        await page.waitForTimeout(500);
        await page.evaluate(() => {
          window.scrollBy({
            top: 300,
            behavior: 'smooth'
          });
        });
        await page.waitForTimeout(1500);
      }
    }
    
    // Scroll to top and back down to catch any missed images
    console.log('\nScrolling to top to catch any missed images...');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(2000);
    
    await page.evaluate(() => {
      window.scrollBy({
        top: document.body.scrollHeight,
        behavior: 'smooth'
      });
    });
    await page.waitForTimeout(2000);
    
    // Final collection
    console.log('Doing final image collection...');
    const finalImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      const urls = imgs
        .map(img => {
          const src = img.src;
          const srcset = img.srcset;
          
          if (srcset) {
            const srcsetUrls = srcset.split(',').map(s => s.trim().split(' ')[0]);
            return srcsetUrls;
          }
          return [src];
        })
        .flat()
        .filter(src => {
          return src && 
                 src.includes('cdninstagram') && 
                 !src.includes('rsrc.php') &&
                 !src.includes('s150x150') &&
                 !src.includes('s320x320') &&
                 (src.includes('/v/t51') || src.includes('scontent'));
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
    console.log('SCRAPING COMPLETE');
    console.log('='.repeat(60));
    console.log(`\nTotal unique post images found: ${allImageUrls.length}\n`);
    
    if (allImageUrls.length === 0) {
      console.log('WARNING: No images were found!');
      console.log('This might mean:');
      console.log('  1. The profile is private and requires login');
      console.log('  2. The profile has no posts');
      console.log('  3. Instagram blocked the automated access');
      console.log('\nTaking a screenshot for debugging...');
      
      const screenshotPath = path.join(__dirname, '../output/instagram_debug.png');
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`Screenshot saved to: ${screenshotPath}`);
    }
    
    // Save to file
    const outputDir = path.join(__dirname, '../output');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const outputFile = path.join(outputDir, `instagram_image_urls_${timestamp}.json`);
    const outputTxt = path.join(outputDir, `instagram_image_urls_${timestamp}.txt`);
    
    // Save as JSON
    fs.writeFileSync(outputFile, JSON.stringify({
      profile: 'nanas__artistry',
      scrapedAt: new Date().toISOString(),
      totalImages: allImageUrls.length,
      imageUrls: allImageUrls
    }, null, 2));
    
    // Save as plain text (one URL per line)
    fs.writeFileSync(outputTxt, allImageUrls.join('\n'));
    
    // Also save to a standard filename (overwrite)
    const standardJsonFile = path.join(outputDir, 'instagram_image_urls.json');
    const standardTxtFile = path.join(outputDir, 'instagram_image_urls.txt');
    fs.writeFileSync(standardJsonFile, JSON.stringify({
      profile: 'nanas__artistry',
      scrapedAt: new Date().toISOString(),
      totalImages: allImageUrls.length,
      imageUrls: allImageUrls
    }, null, 2));
    fs.writeFileSync(standardTxtFile, allImageUrls.join('\n'));
    
    console.log(`Results saved to:`);
    console.log(`  - ${outputFile}`);
    console.log(`  - ${outputTxt}`);
    console.log(`  - ${standardJsonFile} (standard location)`);
    console.log(`  - ${standardTxtFile} (standard location)`);
    
    if (allImageUrls.length > 0) {
      console.log('\nAll Image URLs:');
      console.log('='.repeat(60));
      allImageUrls.forEach((url, index) => {
        console.log(`${(index + 1).toString().padStart(3, ' ')}. ${url}`);
      });
    }
    
    return allImageUrls;
    
  } catch (error) {
    console.error('Error occurred:', error);
    
    // Take screenshot on error
    try {
      const screenshotPath = path.join(__dirname, '../output/instagram_error.png');
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`Error screenshot saved to: ${screenshotPath}`);
    } catch (e) {
      console.log('Could not save error screenshot');
    }
    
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
    console.error('\n✗ Scraping failed:', error.message);
    process.exit(1);
  });
