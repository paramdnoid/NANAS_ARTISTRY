const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  console.log('Navigating to Instagram profile...');
  await page.goto('https://www.instagram.com/nanas__artistry', { 
    waitUntil: 'networkidle',
    timeout: 30000 
  });

  // Wait a bit for initial content to load
  await page.waitForTimeout(3000);

  // Handle cookie consent popup if present
  console.log('Checking for cookie consent popup...');
  try {
    // Try to find and click "Decline optional cookies" or "Allow all cookies" button
    const declineButton = await page.getByRole('button', { name: /ablehnen|decline/i }).first();
    if (declineButton) {
      console.log('Found cookie consent - declining optional cookies');
      await declineButton.click();
      await page.waitForTimeout(2000);
    }
  } catch (e) {
    console.log('No cookie consent popup or could not dismiss it');
  }

  // Try alternative cookie button selectors
  try {
    const cookieButton = await page.$('button:has-text("Optionale Cookies ablehnen")');
    if (cookieButton) {
      console.log('Clicking "Optionale Cookies ablehnen" button');
      await cookieButton.click();
      await page.waitForTimeout(2000);
    }
  } catch (e) {
    console.log('Could not find German cookie button');
  }

  // Try English version
  try {
    const cookieButton = await page.$('button:has-text("Decline optional cookies")');
    if (cookieButton) {
      console.log('Clicking "Decline optional cookies" button');
      await cookieButton.click();
      await page.waitForTimeout(2000);
    }
  } catch (e) {
    console.log('Could not find English cookie button');
  }

  // Take initial screenshot
  const outputDir = path.join(__dirname, '..', 'output', 'instagram');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  await page.screenshot({ 
    path: path.join(outputDir, 'initial_view.png'),
    fullPage: false 
  });
  console.log('Initial screenshot saved');

  // Check for login wall or restrictions
  const loginWall = await page.$('text=Log in to continue');
  const loginButton = await page.$('a[href="/accounts/login/"]');
  
  if (loginWall || loginButton) {
    console.log('⚠️  Login wall detected - limited content available');
  }

  // Try to get profile information
  let profileInfo = {
    username: '',
    bio: '',
    postsCount: 0,
    followersCount: '',
    followingCount: '',
    visiblePosts: 0,
    hasLoginWall: !!loginWall || !!loginButton
  };

  // Get username
  try {
    const usernameElement = await page.$('h2');
    if (usernameElement) {
      profileInfo.username = await usernameElement.textContent();
    }
  } catch (e) {
    console.log('Could not get username');
  }

  // Get bio
  try {
    const bioElement = await page.$('h1');
    if (bioElement) {
      profileInfo.bio = await bioElement.textContent();
    }
  } catch (e) {
    console.log('Could not get bio');
  }

  // Get stats (posts, followers, following) - try multiple selectors
  try {
    // Method 1: Look for stat sections
    const statSections = await page.$$('section ul li');
    if (statSections.length >= 3) {
      for (let i = 0; i < Math.min(3, statSections.length); i++) {
        const text = await statSections[i].textContent();
        console.log(`Stat ${i}: ${text}`);
        if (i === 0) profileInfo.postsCount = text;
        if (i === 1) profileInfo.followersCount = text;
        if (i === 2) profileInfo.followingCount = text;
      }
    }

    // Method 2: Look for specific text patterns
    const allText = await page.textContent('body');
    const postsMatch = allText.match(/(\d+)\s*(Beiträge|posts)/i);
    const followersMatch = allText.match(/(\d+)\s*(Follower|followers)/i);
    const followingMatch = allText.match(/(\d+)\s*(Gefolgt|following)/i);
    
    if (postsMatch && !profileInfo.postsCount) {
      profileInfo.postsCount = `${postsMatch[1]} ${postsMatch[2]}`;
    }
    if (followersMatch && !profileInfo.followersCount) {
      profileInfo.followersCount = `${followersMatch[1]} ${followersMatch[2]}`;
    }
    if (followingMatch && !profileInfo.followingCount) {
      profileInfo.followingCount = `${followingMatch[1]} ${followingMatch[2]}`;
    }
  } catch (e) {
    console.log('Could not get stats:', e.message);
  }

  // Count initial visible posts
  let postImages = await page.$$('article img, a[href*="/p/"] img');
  profileInfo.visiblePosts = postImages.length;
  console.log(`Initial posts visible: ${profileInfo.visiblePosts}`);

  // Scroll to load more posts
  console.log('Starting to scroll to load more posts...');
  let scrollCount = 0;
  let previousPostCount = profileInfo.visiblePosts;
  let noNewContentCount = 0;

  for (let i = 0; i < 15; i++) {
    scrollCount++;
    console.log(`Scroll ${scrollCount}/15...`);
    
    // Scroll down
    await page.evaluate(() => {
      window.scrollBy(0, window.innerHeight);
    });

    // Wait for content to load
    await page.waitForTimeout(2000);

    // Count posts again
    postImages = await page.$$('article img, a[href*="/p/"] img');
    const currentPostCount = postImages.length;
    
    console.log(`Posts visible after scroll ${scrollCount}: ${currentPostCount}`);

    // Take screenshot every 3 scrolls
    if (scrollCount % 3 === 0) {
      await page.screenshot({ 
        path: path.join(outputDir, `after_scroll_${scrollCount}.png`),
        fullPage: false 
      });
      console.log(`Screenshot saved after scroll ${scrollCount}`);
    }

    // Check if new content loaded
    if (currentPostCount === previousPostCount) {
      noNewContentCount++;
      console.log(`No new content loaded (${noNewContentCount}/3)`);
      
      // If no new content after 3 attempts, we've reached the end
      if (noNewContentCount >= 3) {
        console.log('Reached end of available content');
        break;
      }
    } else {
      noNewContentCount = 0;
      previousPostCount = currentPostCount;
    }

    profileInfo.visiblePosts = currentPostCount;
  }

  // Take final full page screenshot
  await page.screenshot({ 
    path: path.join(outputDir, 'final_view.png'),
    fullPage: true 
  });
  console.log('Final screenshot saved');

  // Try to extract post details
  const posts = [];
  try {
    const postLinks = await page.$$('a[href*="/p/"]');
    for (let i = 0; i < Math.min(postLinks.length, 20); i++) {
      const href = await postLinks[i].getAttribute('href');
      if (href) {
        posts.push({
          url: `https://www.instagram.com${href}`,
          index: i + 1
        });
      }
    }
  } catch (e) {
    console.log('Could not extract post URLs');
  }

  profileInfo.posts = posts;

  // Save profile info to JSON
  fs.writeFileSync(
    path.join(outputDir, 'profile_info.json'),
    JSON.stringify(profileInfo, null, 2)
  );

  console.log('\n=== PROFILE SUMMARY ===');
  console.log(`Username: ${profileInfo.username || 'N/A'}`);
  console.log(`Bio: ${profileInfo.bio || 'N/A'}`);
  console.log(`Posts Count: ${profileInfo.postsCount || 'N/A'}`);
  console.log(`Followers: ${profileInfo.followersCount || 'N/A'}`);
  console.log(`Following: ${profileInfo.followingCount || 'N/A'}`);
  console.log(`Visible Posts: ${profileInfo.visiblePosts}`);
  console.log(`Login Wall: ${profileInfo.hasLoginWall ? 'Yes' : 'No'}`);
  console.log(`\nScreenshots and data saved to: ${outputDir}`);

  await browser.close();
})();
