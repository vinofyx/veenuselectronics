import { test, expect } from "@playwright/test";
import path from "node:path";
import fs from "node:fs";

test.describe("Workshop images delivery and browser rendering", () => {
  test.beforeAll(async () => {
    const dir = path.join(process.cwd(), "docs", "screenshots");
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  test("workshop image asset files return HTTP 200", async ({ request }) => {
    const files = [
      "veenus-workshop-smart-tv-v2-480.avif",
      "veenus-workshop-smart-tv-v2-480.webp",
      "veenus-workshop-smart-tv-v2-768.avif",
      "veenus-workshop-smart-tv-v2-768.webp",
      "veenus-workshop-smart-tv-v2-1156.avif",
      "veenus-workshop-smart-tv-v2-1156.webp",
      "veenus-workshop-smart-tv-v2-1600.avif",
      "veenus-workshop-smart-tv-v2-1600.webp",
    ];
    for (const file of files) {
      const res = await request.get(`/images/photos/${file}`);
      expect(res.status(), `Missing asset: ${file}`).toBe(200);
      expect(res.headers()["content-type"]).toMatch(/image\/(webp|avif)/);
      const body = await res.body();
      expect(body.length).toBeGreaterThan(1000);
    }
  });

  test("homepage hero renders workshop TV image and is visible", async ({ page }, info) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const heroImg = page.locator('img[src*="veenus-workshop-smart-tv-v2"]').first();
    await expect(heroImg).toBeVisible();

    const isLoaded = await heroImg.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
    expect(isLoaded).toBe(true);

    const naturalDims = await heroImg.evaluate((img: HTMLImageElement) => ({
      width: img.naturalWidth,
      height: img.naturalHeight,
      src: img.currentSrc,
    }));
    expect(naturalDims.width).toBeGreaterThan(0);
    expect(naturalDims.height).toBeGreaterThan(0);

    await page.screenshot({
      path: path.join("docs", "screenshots", `${info.project.name}-home.png`),
      fullPage: false,
    });
  });

  test("/about-us renders workshop TV image and is visible on all screen sizes", async ({ page }, info) => {
    await page.goto("/about-us");
    await page.waitForLoadState("networkidle");

    const workshopImg = page.locator('img[src*="veenus-workshop-smart-tv-v2"]').first();
    await expect(workshopImg).toBeVisible();

    const isLoaded = await workshopImg.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
    expect(isLoaded).toBe(true);

    const naturalDims = await workshopImg.evaluate((img: HTMLImageElement) => ({
      width: img.naturalWidth,
      height: img.naturalHeight,
      src: img.currentSrc,
    }));
    expect(naturalDims.width).toBeGreaterThan(0);
    expect(naturalDims.height).toBeGreaterThan(0);

    await page.screenshot({
      path: path.join("docs", "screenshots", `${info.project.name}-about-us.png`),
      fullPage: false,
    });
  });

  test("/tv-repair renders workshop TV image and is visible on all screen sizes", async ({ page }, info) => {
    await page.goto("/tv-repair");
    await page.waitForLoadState("networkidle");

    const workshopImg = page.locator('img[src*="veenus-workshop-smart-tv-v2"]').first();
    await expect(workshopImg).toBeVisible();

    const isLoaded = await workshopImg.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
    expect(isLoaded).toBe(true);

    const naturalDims = await workshopImg.evaluate((img: HTMLImageElement) => ({
      width: img.naturalWidth,
      height: img.naturalHeight,
      src: img.currentSrc,
    }));
    expect(naturalDims.width).toBeGreaterThan(0);
    expect(naturalDims.height).toBeGreaterThan(0);

    await page.screenshot({
      path: path.join("docs", "screenshots", `${info.project.name}-tv-repair.png`),
      fullPage: false,
    });
  });
});
