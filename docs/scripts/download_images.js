const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

/**
 * Image Downloader for Instagram URLs
 * 
 * This script downloads all images from the collected Instagram URLs
 * and saves them to the public/gallery folder.
 */

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    
    const file = fs.createWriteStream(filepath);
    
    protocol.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {}); // Delete partial file
      reject(err);
    });
  });
}

function extractImageId(url) {
  // Extract a unique ID from the Instagram URL
  const match = url.match(/\/([^\/]+)\.(jpg|jpeg|png|webp)$/i);
  if (match) {
    return match[1];
  }
  
  // Fallback: use hash of URL
  return url.split('/').pop().split('?')[0].replace(/\.(jpg|jpeg|png|webp)$/i, '');
}

async function downloadAllImages() {
  console.log('📥 Instagram Image Downloader\n');
  
  // Read the JSON file with URLs
  const jsonPath = path.join(__dirname, '../output/instagram_image_urls.json');
  
  if (!fs.existsSync(jsonPath)) {
    console.error('❌ Error: instagram_image_urls.json not found!');
    console.error('   Please run the image extractor script first.');
    console.error(`   Expected location: ${jsonPath}`);
    process.exit(1);
  }
  
  console.log('📖 Reading image URLs...');
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const urls = data.imageUrls || [];
  
  if (urls.length === 0) {
    console.error('❌ No image URLs found in the JSON file!');
    process.exit(1);
  }
  
  console.log(`✓ Found ${urls.length} image URLs\n`);
  
  // Create output directory
  const outputDir = path.join(__dirname, '../public/gallery');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
    console.log(`📁 Created directory: ${outputDir}\n`);
  }
  
  // Download images
  console.log('⬇️  Starting downloads...\n');
  console.log('='.repeat(60));
  
  let successCount = 0;
  let failCount = 0;
  const failed = [];
  
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    const imageId = extractImageId(url);
    const ext = url.match(/\.(jpg|jpeg|png|webp)$/i)?.[1] || 'jpg';
    const filename = `nanas_artistry_${imageId}.${ext}`;
    const filepath = path.join(outputDir, filename);
    
    // Skip if already downloaded
    if (fs.existsSync(filepath)) {
      console.log(`⏭️  [${i + 1}/${urls.length}] Skipped (already exists): ${filename}`);
      successCount++;
      continue;
    }
    
    try {
      await downloadImage(url, filepath);
      console.log(`✅ [${i + 1}/${urls.length}] Downloaded: ${filename}`);
      successCount++;
      
      // Small delay to avoid overwhelming the server
      await new Promise(resolve => setTimeout(resolve, 200));
    } catch (error) {
      console.error(`❌ [${i + 1}/${urls.length}] Failed: ${filename}`);
      console.error(`   Error: ${error.message}`);
      failCount++;
      failed.push({ url, filename, error: error.message });
    }
  }
  
  console.log('='.repeat(60));
  console.log('\n📊 Download Summary:');
  console.log(`   ✅ Successful: ${successCount}`);
  console.log(`   ❌ Failed: ${failCount}`);
  console.log(`   📁 Location: ${outputDir}\n`);
  
  if (failed.length > 0) {
    console.log('⚠️  Failed downloads:');
    failed.forEach(({ filename, error }) => {
      console.log(`   - ${filename}: ${error}`);
    });
    
    // Save failed URLs to a file
    const failedPath = path.join(__dirname, '../output/failed_downloads.json');
    fs.writeFileSync(failedPath, JSON.stringify(failed, null, 2));
    console.log(`\n💾 Failed URLs saved to: ${failedPath}`);
  }
  
  // Create a manifest file
  const manifest = {
    downloadedAt: new Date().toISOString(),
    profile: data.profile,
    totalImages: urls.length,
    successful: successCount,
    failed: failCount,
    outputDirectory: outputDir,
    images: fs.readdirSync(outputDir).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f))
  };
  
  const manifestPath = path.join(outputDir, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`\n📋 Manifest saved to: ${manifestPath}`);
  
  console.log('\n✨ Done!');
}

// Run the downloader
downloadAllImages()
  .then(() => {
    console.log('\n🎉 All images downloaded successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Download failed:', error.message);
    process.exit(1);
  });
