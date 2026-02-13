import { chromium } from "playwright";

const OUTPUT_PATH = new URL("./marktwert-analyse.pdf", import.meta.url).pathname;

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Navigate and wait for full render
  await page.goto("http://localhost:3000/marktwert-analyse", {
    waitUntil: "networkidle",
  });

  // Wait a bit longer for framer-motion animations to finish
  await page.waitForTimeout(3000);

  // Force all motion elements to be visible (skip animations)
  await page.evaluate(() => {
    document.querySelectorAll("[style]").forEach((el) => {
      const style = el.getAttribute("style") || "";
      if (style.includes("opacity: 0") || style.includes("opacity:0")) {
        el.style.opacity = "1";
        el.style.transform = "none";
      }
    });
  });

  await page.waitForTimeout(500);

  await page.pdf({
    path: OUTPUT_PATH,
    format: "A4",
    printBackground: true,
    margin: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" },
  });

  console.log(`PDF saved to: ${OUTPUT_PATH}`);
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
