// Script to scrape Instagram image URLs
// This script scrolls through the page and collects all image URLs

const imageUrls = new Set();

// Function to collect image URLs from the current view
function collectImageUrls() {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    const src = img.src;
    // Filter for actual post images (not profile pics, icons, etc.)
    if (src && src.includes('instagram') && !src.includes('profile') && !src.includes('avatar')) {
      imageUrls.add(src);
    }
  });
  return Array.from(imageUrls);
}

// Function to scroll and wait
async function scrollAndWait(times = 20) {
  for (let i = 0; i < times; i++) {
    console.log(`Scroll ${i + 1}/${times}`);
    
    // Scroll down
    window.scrollTo(0, document.body.scrollHeight);
    
    // Wait for content to load
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Collect URLs after each scroll
    const urls = collectImageUrls();
    console.log(`Found ${urls.length} unique images so far`);
  }
  
  return collectImageUrls();
}

// Execute the scraping
scrollAndWait(20).then(urls => {
  console.log('\n=== FINAL RESULTS ===');
  console.log(`Total unique images found: ${urls.length}`);
  console.log('\nImage URLs:');
  urls.forEach((url, index) => {
    console.log(`${index + 1}. ${url}`);
  });
});
