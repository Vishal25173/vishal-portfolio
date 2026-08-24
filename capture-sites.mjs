import { chromium } from "playwright";
import fs from "node:fs/promises";

const projects = [
  {
    name: "writedissertation",
    url: "https://writedissertation.com/",
  },
  {
    name: "webczarsolutions",
    url: "https://www.webczarsolutions.in/",
  },
  {
    name: "thepodcastproduction",
    url: "https://thepodcastproduction.com/",
  },
  {
    name: "rgpartners",
    url: "https://rgpartners.com.au/",
  },
  {
    name: "modernclinicallab",
    url: "https://modernclinicallab.com/",
  },
  {
    name: "marutimovers",
    url: "https://marutimovers.com/",
  },
  {
    name: "pebblestonebazaar",
    url: "https://pebble-stone-bazaar.lovable.app/",
  },
  {
    name: "bjfindia",
    url: "https://bjfindia.com/",
  },
  {
    name: "lioragrow",
    url: "https://lioragrow.com/",
  },
  {
    name: "fabulikfashion",
    url: "https://fabulikfashion.com/",
  },
  {
    name: "airforceschoolchandigarh",
    url: "http://www.airforceschoolchandigarh.com/",
  },
  {
    name: "satbirbhullar",
    url: "https://satbirbhullar.ca/",
  },
  {
    name: "gurujimetalss",
    url: "https://gurujimetalss.com/",
  },
];

const outputDir = "./public/projects";

await fs.mkdir(outputDir, {
  recursive: true,
});

const browser = await chromium.launch({
  headless: true,
});

const context = await browser.newContext({
  viewport: {
    width: 1440,
    height: 900,
  },

  deviceScaleFactor: 1,

  userAgent:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " +
    "AppleWebKit/537.36 (KHTML, like Gecko) " +
    "Chrome/151.0.0.0 Safari/537.36",
});

const page = await context.newPage();

for (const project of projects) {
  console.log("\n================================");
  console.log(`Capturing: ${project.name}`);
  console.log(`URL: ${project.url}`);
  console.log("================================");

  try {
    await page.goto(project.url, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    await page.waitForTimeout(7000);

    await page.screenshot({
      path: `${outputDir}/${project.name}.webp`,
      type: "webp",
      quality: 90,
      fullPage: false,
    });

    console.log(
      `✓ Saved: ${project.name}.webp`
    );
  } catch (error) {
    console.log(
      `✗ Failed: ${project.name}`
    );

    console.log(error.message);
  }
}

await browser.close();

console.log("\n================================");
console.log("13 PROJECT SCREENSHOTS COMPLETE");
console.log("================================");