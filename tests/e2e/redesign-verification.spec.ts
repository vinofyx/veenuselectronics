import { test, expect } from "@playwright/test";
import path from "node:path";
import fs from "node:fs";

test.describe("Premium Website Redesign Verification & Screenshots", () => {
  const screenshotsDir = path.join(process.cwd(), "docs", "screenshots", "redesign");

  test.beforeAll(async () => {
    if (!fs.existsSync(screenshotsDir)) {
      fs.mkdirSync(screenshotsDir, { recursive: true });
    }
  });

  test("homepage: all 14 structured sections are present and visually rendered", async ({ page }, info) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // 1. Header
    const header = page.locator("header");
    await expect(header).toBeVisible();
    await expect(header.locator('img[alt*="Veenus Electronics"]')).toBeVisible();

    // 2. Hero with TV Dominant visual
    const hero = page.locator("section").first();
    await expect(hero).toBeVisible();
    await expect(page.locator("h1")).toContainText("Professional TV Repair");
    await expect(page.locator("h1")).toContainText("Secunderabad");
    const heroTvImg = hero.locator('img[src*="veenus-workshop-smart-tv-v2"]');
    await expect(heroTvImg).toBeVisible();
    const heroImgLoaded = await heroTvImg.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
    expect(heroImgLoaded).toBe(true);

    // 3. Trust Highlights
    await expect(page.locator('section[aria-label="Our Service Standards"]')).toBeVisible();

    // 5. Why Choose Veenus Electronics
    await expect(page.getByRole("heading", { name: "Why Choose Veenus Electronics", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Independent Multi-Brand Service", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Component-Level Board Diagnostics", exact: true })).toBeVisible();

    // 6. TV Repair Services (All 7 services)
    await expect(page.getByRole("heading", { name: "TV Repair Services", exact: true })).toBeVisible();
    const serviceSlugs = [
      "led-tv-repair",
      "smart-tv-repair",
      "4k-tv-repair",
      "oled-tv-repair",
      "qled-tv-repair",
      "android-tv-repair",
      "lcd-tv-repair",
    ];
    for (const slug of serviceSlugs) {
      await expect(page.locator(`main a[href="/tv-repair/${slug}"]`).first()).toBeVisible();
    }

    // 7. TV Brands We Repair
    await expect(page.getByRole("heading", { name: "TV BRANDS (Independent Repair for All Listed Makes)", exact: true })).toBeVisible();
    const expectedBrands = ["Sony", "LG", "Samsung", "Panasonic", "OnePlus", "Vu", "Hisense", "Xiaomi", "Haier", "TCL"];
    for (const brand of expectedBrands) {
      await expect(page.locator(`ul[aria-label="TV brands"] >> text=${brand}`)).toBeVisible();
    }

    // 8. Common TV Problems
    await expect(page.getByRole("heading", { name: "Common TV Problems", exact: true })).toBeVisible();
    await expect(page.locator('main a[href="/tv-problems/tv-not-turning-on"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/tv-problems/tv-black-screen"]').first()).toBeVisible();

    // 9. How Our Repair Process Works
    await expect(page.getByRole("heading", { name: "How Our Repair Process Works", exact: true })).toBeVisible();
    const processSteps = page.locator("ol").getByRole("heading");
    await expect(processSteps.filter({ hasText: "Contact Us" })).toBeVisible();
    await expect(processSteps.filter({ hasText: "TV Diagnosis" })).toBeVisible();
    await expect(processSteps.filter({ hasText: "Approve Estimate" })).toBeVisible();
    await expect(processSteps.filter({ hasText: "Repair & Testing" })).toBeVisible();

    // 10. Service Areas
    await expect(page.getByRole("heading", { name: "Areas We Serve in Secunderabad", exact: true })).toBeVisible();
    const serviceAreaList = page.locator('ul[aria-label="Service areas"]');
    await expect(serviceAreaList.getByText("Karkhana", { exact: true })).toBeVisible();
    await expect(serviceAreaList.getByText("Tirumalagiri", { exact: true })).toBeVisible();
    await expect(serviceAreaList.getByText("Sainikpuri", { exact: true })).toBeVisible();

    // 11. Workshop Gallery
    await expect(page.getByRole("heading", { name: "Workshop & Repair Bench Gallery", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "LED & Smart TV Panel Diagnosis", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Motherboard & Power Supply Testing", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Micro-Soldering & Circuit Repair", exact: true })).toBeVisible();

    // 12. Customer Reviews
    await expect(page.getByRole("heading", { name: "Customer Reviews & Feedback", exact: true })).toBeVisible();
    await expect(page.getByText("We only publish genuine customer reviews").first()).toBeVisible();

    // 13. Final CTA
    await expect(page.getByRole("heading", { name: "Need Your Television Repaired Today?", exact: true })).toBeVisible();
    await expect(page.locator('main a[href^="tel:"]').first()).toBeVisible();

    // 14. Footer
    const footer = page.locator("footer");
    await expect(footer).toBeVisible();
    await expect(footer).toContainText("All Rights Reserved");

    // Capture homepage screenshots
    await page.screenshot({
      path: path.join(screenshotsDir, `${info.project.name}-homepage-hero.png`),
      fullPage: false,
    });

    const gallery = page.locator("text=Workshop & Repair Bench Gallery").locator("xpath=ancestor::section");
    await gallery.screenshot({
      path: path.join(screenshotsDir, `${info.project.name}-workshop-gallery.png`),
    });
  });

  // Quick enquiry card was removed per user request

  test("inner pages visual verification and screenshots", async ({ page }, info) => {
    // Only capture inner pages on desktop and mobile (android) to save test time
    if (info.project.name !== "desktop" && info.project.name !== "android") {
      return;
    }

    const pagesToCapture = [
      { path: "/tv-repair", name: "tv-repair" },
      { path: "/tv-repair/led-tv-repair", name: "led-tv-repair" },
      { path: "/tv-problems/tv-black-screen", name: "problem-black-screen" },
      { path: "/tv-brand-repair/sony-tv-repair", name: "brand-sony" },
      { path: "/about-us", name: "about-us" },
      { path: "/how-it-works", name: "how-it-works" },
      { path: "/book-repair", name: "book-repair" },
      { path: "/contact-us", name: "contact-us" },
      { path: "/service-areas", name: "service-areas" },
    ];

    for (const item of pagesToCapture) {
      await page.goto(item.path);
      await page.waitForLoadState("networkidle");
      await page.screenshot({
        path: path.join(screenshotsDir, `${info.project.name}-${item.name}.png`),
        fullPage: false,
      });
    }
  });
});
