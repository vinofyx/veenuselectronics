import { test, expect } from "@playwright/test";
import path from "node:path";
import fs from "node:fs";

const ALL_ROUTES = [
  "/",
  "/about-us",
  "/how-it-works",
  "/book-repair",
  "/contact-us",
  "/customer-reviews",
  "/faq",
  "/service-areas",
  "/privacy-policy",
  "/terms-and-conditions",
  "/tv-repair",
  "/tv-repair/led-tv-repair",
  "/tv-repair/lcd-tv-repair",
  "/tv-repair/smart-tv-repair",
  "/tv-repair/oled-tv-repair",
  "/tv-repair/qled-tv-repair",
  "/tv-repair/android-tv-repair",
  "/tv-repair/4k-tv-repair",
  "/tv-problems",
  "/tv-problems/tv-not-turning-on",
  "/tv-problems/tv-sound-but-no-picture",
  "/tv-problems/tv-black-screen",
  "/tv-problems/tv-screen-lines",
  "/tv-problems/tv-backlight-repair",
  "/tv-problems/tv-motherboard-repair",
  "/tv-problems/tv-power-supply-repair",
  "/tv-problems/tv-hdmi-problem",
  "/tv-problems/tv-wifi-problem",
  "/tv-problems/tv-restarting-problem",
  "/tv-problems/tv-screen-repair",
  "/tv-brand-repair",
  "/tv-brand-repair/sony-tv-repair",
  "/tv-brand-repair/lg-tv-repair",
  "/tv-brand-repair/samsung-tv-repair",
  "/tv-brand-repair/panasonic-tv-repair",
  "/tv-brand-repair/oneplus-tv-repair",
  "/tv-brand-repair/hisense-tv-repair",
  "/tv-brand-repair/mi-tv-repair",
  "/tv-brand-repair/haier-tv-repair",
  "/tv-brand-repair/tcl-tv-repair",
  "/blog",
  "/blog/tv-sound-but-no-picture-torch-test",
  "/blog/protect-tv-from-voltage-fluctuations",
  "/blog/find-your-tv-model-number",
];

const VERIFIED_PHONES = ["+916300473113", "+916300985787"];
const VERIFIED_WHATSAPP = ["916300473113", "916300985787"];
const VERIFIED_EMAIL = "n.vikram1086@gmail.com";

test.describe("Website-Wide Interactive Functionality Audit", () => {
  let screenshotDir: string;

  test.beforeAll(() => {
    screenshotDir = path.join(process.cwd(), "docs", "screenshots", "interactive-audit");
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }
  });

  test("Crawl all 44 routes and audit all visible links, buttons and interactive controls", async ({ page, request }, testInfo) => {
    test.setTimeout(180_000);
    // Only run comprehensive crawl on desktop to inspect all pages once
    test.skip(testInfo.project.name !== "desktop", "Crawl runs once on desktop");

    let totalElementsAudited = 0;
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    for (const route of ALL_ROUTES) {
      const res = await page.goto(route);
      expect(res?.status(), `Route ${route} returned status ${res?.status()}`).toBe(200);

      // Audit all links on the page in a single evaluate to avoid IPC roundtrip timeouts
      const linkAudits = await page.evaluate(() => {
        const anchors = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href]"));
        return anchors.map((a) => ({
          href: a.getAttribute("href") || "",
          target: a.getAttribute("target"),
          rel: a.getAttribute("rel"),
          text: a.innerText.trim(),
        }));
      });

      for (const item of linkAudits) {
        expect(item.href, `Empty href found on ${route}`).toBeTruthy();
        expect(item.href, `Placeholder href='#' found on ${route}`).not.toBe("#");
        expect(item.href, `javascript: href found on ${route}`).not.toMatch(/^javascript:/i);
        expect(item.href, `Unreplaced template in href on ${route}`).not.toContain("undefined");

        totalElementsAudited++;

        // Validate Tel links
        if (item.href.startsWith("tel:")) {
          const number = item.href.replace("tel:", "");
          expect(VERIFIED_PHONES, `Unverified phone number ${number} on ${route}`).toContain(number);
        }

        // Validate WhatsApp links
        if (item.href.includes("wa.me/")) {
          const match = item.href.match(/wa\.me\/(\d+)/);
          if (match) {
            expect(VERIFIED_WHATSAPP, `Unverified WhatsApp number ${match[1]} on ${route}`).toContain(match[1]);
          }
          expect(item.target, `WhatsApp link on ${route} must have target="_blank"`).toBe("_blank");
          expect(item.rel, `WhatsApp link on ${route} must have rel="noopener noreferrer"`).toContain("noopener");
        }

        // Validate Email links
        if (item.href.startsWith("mailto:")) {
          const email = item.href.replace("mailto:", "");
          expect(email, `Email on ${route} must match business email`).toBe(VERIFIED_EMAIL);
        }

        // Validate SMS links
        if (item.href.startsWith("sms:")) {
          const match = item.href.match(/^sms:(\+?\d+)/);
          if (match) {
            expect(VERIFIED_PHONES, `SMS phone on ${route} must be verified`).toContain(match[1]);
          }
        }
      }

      // Audit all button elements on the page
      const buttonAudits = await page.evaluate(() => {
        const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("button"));
        return buttons.map((b) => ({
          type: b.getAttribute("type"),
          ariaLabel: b.getAttribute("aria-label"),
          text: b.innerText.trim(),
        }));
      });

      for (const btn of buttonAudits) {
        totalElementsAudited++;
        expect(["button", "submit", "reset"]).toContain(btn.type ?? "button");
      }
    }

    expect(consoleErrors, `Console errors encountered during crawl`).toEqual([]);
    expect(totalElementsAudited).toBeGreaterThan(500);
  });

  test("Desktop navigation: dropdown menus, sublinks, and header actions", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Desktop only (>=1280px)");

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Logo click navigates to homepage
    const logo = page.locator('header a[aria-label="Veenus Electronics - home"]');
    await expect(logo).toBeVisible();
    await logo.click();
    await expect(page).toHaveURL(/\/$/);

    // Header "Call Now" button
    const headerCall = page.locator('header a[aria-label^="Call Now"]');
    if (await headerCall.isVisible()) {
      const callHref = await headerCall.getAttribute("href");
      expect(callHref).toMatch(/^tel:\+916300/);
    }

    // Header "Book Repair" button
    const headerBook = page.locator('header a[href="/book-repair"]').first();
    await expect(headerBook).toBeVisible();
    await headerBook.click();
    await expect(page).toHaveURL(/\/book-repair$/);

    // Desktop Dropdown: "TV Repair"
    await page.goto("/");
    const tvRepairBtn = page.getByRole("button", { name: "TV Repair", exact: true });
    await expect(tvRepairBtn).toBeVisible();

    // Hover to open
    await tvRepairBtn.hover();
    const dropdown = page.locator("#menu-tv-repair");
    await expect(dropdown).toBeVisible();

    // Take screenshot of open dropdown
    await page.screenshot({
      path: path.join("docs", "screenshots", "interactive-audit", `${testInfo.project.name}-dropdown-open.png`),
    });

    // Click "LED TV Repair" inside dropdown using exact href
    const ledLink = dropdown.locator('a[href="/tv-repair/led-tv-repair"]');
    await expect(ledLink).toBeVisible();
    await ledLink.click();
    await expect(page).toHaveURL(/\/tv-repair\/led-tv-repair$/);

    // Desktop Dropdown: "TV Problems"
    await page.goto("/");
    const tvProblemsBtn = page.getByRole("button", { name: "TV Problems", exact: true });
    await expect(tvProblemsBtn).toBeVisible();
    await tvProblemsBtn.hover();
    const problemsDropdown = page.locator("#menu-tv-problems");
    await expect(problemsDropdown).toBeVisible();

    const notTurningOnLink = problemsDropdown.locator('a[href="/tv-problems/tv-not-turning-on"]');
    await expect(notTurningOnLink).toBeVisible();
    await notTurningOnLink.click();
    await expect(page).toHaveURL(/\/tv-problems\/tv-not-turning-on$/);
  });

  test("Mobile navigation: hamburger toggle, accordion categories, drawer actions, close button", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "desktop" || testInfo.project.name === "laptop", "Mobile/tablet only");

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Hamburger button
    const menuBtn = page.locator('button[aria-label="Open menu"]');
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    // Drawer opens
    const drawer = page.locator("#mobile-menu");
    await expect(drawer).toBeVisible();

    // Take screenshot of open mobile drawer
    await page.screenshot({
      path: path.join("docs", "screenshots", "interactive-audit", `${testInfo.project.name}-mobile-drawer.png`),
    });

    // Expand accordion inside mobile menu
    const tvRepairSummary = drawer.locator("summary", { hasText: "TV Repair" });
    await expect(tvRepairSummary).toBeVisible();
    await tvRepairSummary.click();

    // Submenu links should be visible
    const smartTvLink = drawer.getByRole("link", { name: "Smart TV Repair" });
    await expect(smartTvLink).toBeVisible();

    // Click "Smart TV Repair" in mobile menu -> navigates and closes drawer
    await smartTvLink.click();
    await expect(page).toHaveURL(/\/tv-repair\/smart-tv-repair$/);
    await expect(drawer).not.toBeVisible();

    // Test close button
    const menuBtn2 = page.locator('button[aria-label="Open menu"]');
    await menuBtn2.click();
    await expect(drawer).toBeVisible();

    const closeBtn = drawer.locator('button[aria-label="Close menu"]');
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();
    await expect(drawer).not.toBeVisible();
  });

  test("FAQ accordion: expand and collapse items", async ({ page }, testInfo) => {
    await page.goto("/faq");
    await page.waitForLoadState("networkidle");

    const firstSummary = page.locator("details summary").first();
    await expect(firstSummary).toBeVisible();

    // Get the second FAQ (which is closed by default)
    const secondDetails = page.locator("details").nth(1);
    const secondSummary = secondDetails.locator("summary");
    const secondAnswer = secondDetails.locator("p");

    // Second FAQ is closed initially
    expect(await secondDetails.getAttribute("open")).toBeNull();

    // Click to expand
    await secondSummary.click();
    expect(await secondDetails.getAttribute("open")).not.toBeNull();
    await expect(secondAnswer).toBeVisible();

    // Take screenshot of expanded FAQ
    await page.screenshot({
      path: path.join("docs", "screenshots", "interactive-audit", `${testInfo.project.name}-faq-expanded.png`),
    });

    // Click again to collapse
    await secondSummary.click();
    expect(await secondDetails.getAttribute("open")).toBeNull();
  });

  test("Mobile sticky action bar: Call, WhatsApp, Book Repair buttons", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "desktop" || testInfo.project.name === "laptop", "Mobile/tablet only");

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // On mobile (<768px), the sticky action bar is visible
    if (testInfo.project.name === "android" || testInfo.project.name === "iphone") {
      const bottomBar = page.locator("div.fixed.inset-x-0.bottom-0");
      await expect(bottomBar).toBeVisible();

      // Call Now button
      const callBtn = bottomBar.locator('a[aria-label^="Call Now"]');
      await expect(callBtn).toBeVisible();
      expect(await callBtn.getAttribute("href")).toMatch(/^tel:\+916300/);

      // WhatsApp button
      const waBtn = bottomBar.locator('a[aria-label="Chat on WhatsApp"]');
      await expect(waBtn).toBeVisible();
      expect(await waBtn.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/916300/);
      expect(await waBtn.getAttribute("target")).toBe("_blank");

      // Book Repair button
      const bookBtn = bottomBar.locator('a[href="/book-repair"]');
      await expect(bookBtn).toBeVisible();
      await bookBtn.click();
      await expect(page).toHaveURL(/\/book-repair$/);
    }
  });

  test("Floating WhatsApp button on desktop/tablet", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "android" || testInfo.project.name === "iphone", "Desktop/tablet only");

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const floatingWa = page.locator('a[aria-label^="Chat with us on WhatsApp"]');
    await expect(floatingWa).toBeVisible();
    expect(await floatingWa.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/916300/);
    expect(await floatingWa.getAttribute("target")).toBe("_blank");
  });

  test("Book Repair page interactive options", async ({ page }, testInfo) => {
    await page.goto("/book-repair");
    await page.waitForLoadState("networkidle");

    // Verify Call actions
    const callLinks = page.locator('main a[href^="tel:"]');
    expect(await callLinks.count()).toBeGreaterThanOrEqual(1);
    for (const link of await callLinks.all()) {
      expect(await link.getAttribute("href")).toMatch(/^tel:\+916300/);
    }

    // Verify WhatsApp actions
    const waLinks = page.locator('main a[href^="https://wa.me/"]');
    expect(await waLinks.count()).toBeGreaterThanOrEqual(1);
    for (const link of await waLinks.all()) {
      const href = await link.getAttribute("href");
      expect(href).toMatch(/^https:\/\/wa\.me\/916300/);
      expect(href).toContain("text=");
      expect(await link.getAttribute("target")).toBe("_blank");
    }

    // Verify SMS actions
    const smsLinks = page.locator('main a[href^="sms:"]');
    expect(await smsLinks.count()).toBeGreaterThanOrEqual(1);
    for (const link of await smsLinks.all()) {
      const href = await link.getAttribute("href");
      expect(href).toMatch(/^sms:\+916300/);
    }

    // Capture screenshot of book repair interactive layout
    await page.screenshot({
      path: path.join("docs", "screenshots", "interactive-audit", `${testInfo.project.name}-book-repair-page.png`),
    });
  });

  test("Contact Us page interactive options", async ({ page }, testInfo) => {
    await page.goto("/contact-us");
    await page.waitForLoadState("networkidle");

    // Primary Call button
    const heroCall = page.locator('section a[href^="tel:"]').first();
    await expect(heroCall).toBeVisible();
    expect(await heroCall.getAttribute("href")).toMatch(/^tel:\+916300/);

    // Primary WhatsApp button
    const heroWa = page.locator('section a[href^="https://wa.me/"]').first();
    await expect(heroWa).toBeVisible();
    expect(await heroWa.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/916300/);

    // Directions button
    const directionsBtn = page.locator('a[href*="google.com/maps"]').first();
    await expect(directionsBtn).toBeVisible();
    expect(await directionsBtn.getAttribute("target")).toBe("_blank");

    // Capture screenshot of contact us interactive layout
    await page.screenshot({
      path: path.join("docs", "screenshots", "interactive-audit", `${testInfo.project.name}-contact-us-page.png`),
    });
  });

  test("Clickable service cards and brand cards navigate correctly", async ({ page }) => {
    // Homepage brand card
    await page.goto("/");
    const samsungCard = page.locator('a[href="/tv-brand-repair/samsung-tv-repair"]').first();
    await expect(samsungCard).toBeVisible();
    await samsungCard.click();
    await expect(page).toHaveURL(/\/tv-brand-repair\/samsung-tv-repair$/);

    // Homepage problem card
    await page.goto("/");
    const notTurningOnCard = page.locator('a[href="/tv-problems/tv-not-turning-on"]').first();
    await expect(notTurningOnCard).toBeVisible();
    await notTurningOnCard.click();
    await expect(page).toHaveURL(/\/tv-problems\/tv-not-turning-on$/);

    // Homepage service card
    await page.goto("/");
    const ledTvCard = page.locator('a[href="/tv-repair/led-tv-repair"]').first();
    await expect(ledTvCard).toBeVisible();
    await ledTvCard.click();
    await expect(page).toHaveURL(/\/tv-repair\/led-tv-repair$/);
  });
});
