/**
 * Instagram Image URL Extractor - Console Script
 * 
 * INSTRUCTIONS:
 * 1. Open https://www.instagram.com/nanas__artistry in your browser
 * 2. Scroll down manually to load as many posts as you want
 * 3. Open the browser console (F12 or Cmd+Option+I on Mac)
 * 4. Copy and paste this entire script into the console
 * 5. Press Enter to run it
 * 6. The script will:
 *    - Automatically scroll to load more posts
 *    - Collect all image URLs
 *    - Display them in the console
 *    - Download them as a JSON file
 */

(async function extractInstagramImages() {
  console.log('🚀 Starting Instagram Image Extractor...\n');
  
  const imageUrls = new Set();
  let scrollCount = 0;
  const maxScrolls = 25;
  let noNewImagesCount = 0;
  
  // Function to collect image URLs
  function collectImages() {
    const imgs = document.querySelectorAll('img');
    let newCount = 0;
    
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
          
          // Clean URL (remove query parameters)
          const cleanUrl = src.split('?')[0];
          
          if (!imageUrls.has(cleanUrl)) {
            imageUrls.add(cleanUrl);
            newCount++;
          }
        }
      });
    });
    
    return newCount;
  }
  
  // Initial collection
  console.log('📸 Collecting initial images...');
  collectImages();
  console.log(`   Found ${imageUrls.size} images\n`);
  
  // Scroll and collect
  console.log('📜 Starting auto-scroll...\n');
  
  for (let i = 0; i < maxScrolls; i++) {
    const previousCount = imageUrls.size;
    
    // Scroll down
    window.scrollBy({
      top: window.innerHeight * 0.8,
      behavior: 'smooth'
    });
    
    // Wait for content to load
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Collect new images
    const newCount = collectImages();
    const totalCount = imageUrls.size;
    
    console.log(`Scroll ${i + 1}/${maxScrolls}: ${totalCount} total images (+${newCount} new)`);
    
    // Check if we found new images
    if (totalCount === previousCount) {
      noNewImagesCount++;
      if (noNewImagesCount >= 5) {
        console.log('\n✓ No new images found after 5 scrolls. Stopping.\n');
        break;
      }
    } else {
      noNewImagesCount = 0;
    }
    
    // Every few scrolls, scroll up a bit to trigger lazy loading
    if (i % 4 === 0 && i > 0) {
      window.scrollBy({ top: -300, behavior: 'smooth' });
      await new Promise(resolve => setTimeout(resolve, 500));
      window.scrollBy({ top: 300, behavior: 'smooth' });
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  
  // Final collection
  console.log('📸 Final image collection...');
  collectImages();
  
  // Convert to array and sort
  const allUrls = Array.from(imageUrls).sort();
  
  console.log('\n' + '='.repeat(60));
  console.log('✅ EXTRACTION COMPLETE');
  console.log('='.repeat(60));
  console.log(`\nTotal unique images found: ${allUrls.length}\n`);
  
  if (allUrls.length === 0) {
    console.log('⚠️  No images found!');
    console.log('Make sure you are on the profile page and logged in to Instagram.');
    return;
  }
  
  // Display all URLs
  console.log('📋 All Image URLs:');
  console.log('='.repeat(60));
  allUrls.forEach((url, index) => {
    console.log(`${(index + 1).toString().padStart(3, ' ')}. ${url}`);
  });
  
  // Create downloadable JSON file
  const data = {
    profile: 'nanas__artistry',
    extractedAt: new Date().toISOString(),
    totalImages: allUrls.length,
    imageUrls: allUrls
  };
  
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  // Create download link
  const a = document.createElement('a');
  a.href = url;
  a.download = `instagram_images_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  console.log('\n💾 JSON file downloaded!');
  console.log('\n📦 You can also copy the data object:');
  console.log('window.instagramImageData = ', data);
  
  // Store in window for easy access
  window.instagramImageData = data;
  
  return data;
})();
