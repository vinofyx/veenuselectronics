import { test, expect, type Page } from "@playwright/test";
import { expectedSiteUrl } from "./site-url";

/** Checks for the TV-repair-only update: hero, contact details, brand order, service areas, removed services, SEO. */

const PRIMARY_TEL = "tel:+916300473113";
const PRIMARY_WA = /^https:\/\/wa\.me\/916300473113\?text=\S+$/;
const ALL_TELS = [PRIMARY_TEL, "tel:+916300985787"];

const BRAND_ORDER = ["Sony", "LG", "Samsung", "Panasonic", "OnePlus", "Vu", "Hisense", "Xiaomi", "Haier", "TCL"];
const BRAND_SLUGS: Record<string, string> = {
  Sony: "sony-tv-repair",
  LG: "lg-tv-repair",
  Samsung: "samsung-tv-repair",
  Panasonic: "panasonic-tv-repair",
  OnePlus: "oneplus-tv-repair",
  Hisense: "hisense-tv-repair",
  Xiaomi: "mi-tv-repair",
  Haier: "haier-tv-repair",
  TCL: "tcl-tv-repair",
};
const AREAS = ["Secunderabad", "Karkhana", "Tirumalagiri", "Alwal", "Suchitra", "Kompally", "Bowenpally", "ECIL", "Yapral", "Sainikpuri", "Kapra", "Saket", "Dammaiguda", "Balaji Nagar", "Kowkoor"];

const TV_ROUTES = [
  "/tv-repair",
  ...["led", "lcd", "smart", "oled", "qled", "android", "4k"].map((s) => `/tv-repair/${s}-tv-repair`),
  "/tv-problems",
  ...[
    "tv-not-turning-on",
    "tv-sound-but-no-picture",
    "tv-black-screen",
    "tv-screen-lines",
    "tv-backlight-repair",
    "tv-motherboard-repair",
    "tv-power-supply-repair",
    "tv-hdmi-problem",
    "tv-wifi-problem",
    "tv-restarting-problem",
    "tv-screen-repair",
  ].map((s) => `/tv-problems/${s}`),
  "/tv-brand-repair",
  ...Object.values(BRAND_SLUGS).map((s) => `/tv-brand-repair/${s}`),
];

const REMOVED_ROUTES = ["/electronics-repair", ...["home-theatre", "speaker", "amplifier", "projector", "dvd-player", "set-top-box"].map((s) => `/electronics-repair/${s}-repair`)];
const REMOVED_TEXT = /home theat(er|re) repair|speaker repair|amplifier repair|projector repair|(dvd|blu-?ray)( player)? repair|set[- ]?top[- ]?box repair|other electronics/i;

const fitsViewport = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/** True when the element is fully inside the first screen and not covered by the phone action bar. */
async function expectAboveFold(page: Page, selector: ReturnType<Page["locator"]>) {
  await expect(selector).toBeVisible();
  const box = (await selector.boundingBox())!;
  const { width, height } = page.viewportSize()!;
  const bar = width < 768 ? 72 : 0;
  expect(box.y + box.height, "below the first screen").toBeLessThanOrEqual(height - bar);
}

test.describe("homepage hero", () => {
  test("a large TV photo is the main visual, with call and booking actions on the first screen", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText(/TV Repair\s*in Secunderabad/);
    const hero = page.locator("main section").first();
    const img = hero.locator("img");
    await expect(img).toHaveCount(1);
    await expect(img).toHaveAttribute("src", /veenus-workshop-smart-tv-v2/);
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
    const box = (await img.boundingBox())!;
    const { width } = page.viewportSize()!;
    // Share of the content column (the page is capped at 1440px on very wide screens).
    expect(box.width / Math.min(width, 1440), "TV photo should dominate").toBeGreaterThanOrEqual(width >= 1024 ? 0.5 : 0.85);

    const call = hero.getByRole("link", { name: /Call Now: \+91 6300473113/ });
    await expect(call).toHaveAttribute("href", PRIMARY_TEL);
    await expectAboveFold(page, call);
    await expect(hero.getByRole("link", { name: "Book TV Repair" })).toHaveAttribute("href", "/book-repair");
    await expect(hero.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", PRIMARY_WA);
    expect(await fitsViewport(page)).toBeLessThanOrEqual(1);
  });
});

test.describe("homepage images", () => {
  test("every image loads, and the unlicensed photos are gone", async ({ page, request }) => {
    await page.goto("/");
    for (const img of await page.locator("img").all()) {
      if (!(await img.isVisible())) continue;
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), await img.getAttribute("src") ?? "").toBe(true);
    }
    expect(await page.content()).not.toMatch(/tv-repair-(board-testing|open-back-diagnosis)/);
    for (const file of ["tv-repair-board-testing-387.webp", "tv-repair-open-back-diagnosis-475.webp"]) {
      expect((await request.get(`/images/photos/${file}`)).status(), file).toBe(404);
    }
  });
});

test.describe("contact page", () => {
  test("primary number, Call Now and WhatsApp are on the first screen", async ({ page }) => {
    await page.goto("/contact-us");
    const top = page.locator("main section").first();
    const number = top.getByRole("link", { name: "+91 6300473113", exact: true });
    await expect(number).toHaveAttribute("href", PRIMARY_TEL);
    await expectAboveFold(page, number);
    const call = top.getByRole("link", { name: "Call Now" });
    await expect(call).toHaveAttribute("href", PRIMARY_TEL);
    await expectAboveFold(page, call);
    const wa = top.getByRole("link", { name: "WhatsApp", exact: true });
    await expect(wa).toHaveAttribute("href", PRIMARY_WA);
    await expectAboveFold(page, wa);
    expect(await fitsViewport(page)).toBeLessThanOrEqual(1);
  });

  test("email, address and all 15 areas are shown; no working hours are invented", async ({ page }) => {
    await page.goto("/contact-us");
    await expect(page.locator('main a[href^="mailto:"]')).toBeVisible();
    await expect(page.locator("main").getByText(/Door (number|No\.) 8-08-007, Doventon Road, Bollaram, PIN 500010, India/)).toBeVisible();
    await expect(page.locator("main").getByRole("list", { name: "Service areas" }).getByRole("listitem")).toHaveText(AREAS);
    await expect(page.locator("main").getByText("Working hours")).toHaveCount(0);
  });
});

test.describe("brands", () => {
  for (const path of ["/", "/tv-brand-repair"]) {
    test(`${path} lists brands in the client order with the right links`, async ({ page }) => {
      await page.goto(path);
      const items =
        path === "/"
          ? page.getByRole("list", { name: "TV brands" }).getByRole("listitem")
          : page.locator("main ul").first().locator(":scope > li");
      await expect(items.first()).toBeVisible();
      for (const [i, name] of BRAND_ORDER.entries()) {
        const item = items.nth(i);
        await expect(item).toContainText(name);
        const link = item.getByRole("link");
        if (BRAND_SLUGS[name]) await expect(link).toHaveAttribute("href", `/tv-brand-repair/${BRAND_SLUGS[name]}`);
        else for (const l of await link.all()) expect(await l.getAttribute("href")).not.toContain("/tv-brand-repair/");
      }
    });
  }

  test("Vu is clearly handled without a repair page of its own", async ({ page, request }) => {
    await page.goto("/");
    const grid = page.getByRole("list", { name: "TV brands" });
    const tile = grid.getByRole("link", { name: /Vu\s*Contact us/i });
    await expect(tile).toHaveAttribute("href", "/contact-us");
    await expect(page.getByText("Vu: no separate repair page yet")).toBeVisible();
    await tile.click();
    await expect(page).toHaveURL(/\/contact-us$/);

    await page.goto("/tv-brand-repair");
    const card = page.locator("main ul").first().locator(":scope > li").nth(BRAND_ORDER.indexOf("Vu"));
    await expect(card).toContainText("There is no separate Vu repair page.");
    await expect(card.getByRole("link", { name: /Call Now/ })).toHaveAttribute("href", PRIMARY_TEL);
    await expect(card.getByRole("link", { name: /WhatsApp/ })).toHaveAttribute("href", PRIMARY_WA);
    expect(await fitsViewport(page)).toBeLessThanOrEqual(1);
    expect((await request.get("/tv-brand-repair/vu-tv-repair")).status()).toBe(404);
  });

  test("footer lists brands in the client order", async ({ page }) => {
    await page.goto("/");
    const column = page.locator("footer div").filter({ has: page.getByRole("heading", { name: "TV BRANDS (Independent Repair for All Listed Makes)" }) }).last();
    await expect(column.getByRole("listitem")).toHaveText(BRAND_ORDER.map((b) => (b === "Vu" ? "Vu (contact us)" : b)));
  });
});

test.describe("service areas", () => {
  for (const path of ["/service-areas", "/"]) {
    test(`${path} shows all 15 localities in order`, async ({ page }) => {
      await page.goto(path);
      const items = page.locator("main").getByRole("list", { name: "Service areas" }).getByRole("listitem");
      await expect(items).toHaveText(AREAS);
      for (const item of await items.all()) {
        await expect(item).toBeVisible();
        expect(await item.evaluate((el) => el.scrollWidth - el.clientWidth), "clipped locality name").toBeLessThanOrEqual(1);
      }
      expect(await fitsViewport(page)).toBeLessThanOrEqual(1);
    });
  }
});

test.describe("footer and navigation", () => {
  test("copyright line is updated", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("footer")).toContainText(`© ${new Date().getFullYear()} Veenus Electronics. All Rights Reserved.`);
    await expect(page.locator("footer")).not.toContainText(/authorised service centre/i);
  });

  test("header has no overlapping parts and offers no removed services", async ({ page }) => {
    await page.goto("/");
    if (page.viewportSize()!.width >= 1280) {
      const parts = [page.locator("header .container > a").first(), page.getByRole("navigation", { name: "Main" }), page.locator("header .container > div").last()];
      const boxes = await Promise.all(parts.map(async (p) => (await p.boundingBox())!));
      expect(boxes[0].x + boxes[0].width).toBeLessThanOrEqual(boxes[1].x);
      expect(boxes[1].x + boxes[1].width).toBeLessThanOrEqual(boxes[2].x);
      await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Service Areas" })).toBeVisible();
    } else {
      await page.getByRole("button", { name: "Open menu" }).click();
      const menu = page.locator("#mobile-menu");
      await expect(menu.getByText("Service Areas", { exact: true })).toBeVisible();
      await expect(menu.getByText(REMOVED_TEXT)).toHaveCount(0);
      await expect(menu.locator('a[href^="/electronics-repair"]')).toHaveCount(0);
    }
  });
});

test.describe("every retained TV route", () => {
  test("loads, fits the screen, and uses only the confirmed numbers", async ({ page }) => {
    test.setTimeout(240_000);
    for (const path of TV_ROUTES) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(200);
      await expect(page.locator("h1"), path).toHaveCount(1);
      expect(await fitsViewport(page), `${path} is wider than the screen`).toBeLessThanOrEqual(1);
      for (const href of await page.locator('a[href^="tel:"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) expect(ALL_TELS, path).toContain(href);
      for (const href of await page.locator('a[href^="https://wa.me/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!)))
        expect(href, path).toMatch(/^https:\/\/wa\.me\/91(6300473113|6300985787)\?text=/);
    }
  });
});

/** Every public page. The sitemap must list exactly these. */
const PUBLIC_ROUTES = [
  "/",
  "/book-repair",
  ...TV_ROUTES,
  "/contact-us",
  "/service-areas",
  "/about-us",
  "/how-it-works",
  "/customer-reviews",
  "/faq",
  "/blog",
  "/blog/tv-sound-but-no-picture-torch-test",
  "/blog/protect-tv-from-voltage-fluctuations",
  "/blog/find-your-tv-model-number",
  "/privacy-policy",
  "/terms-and-conditions",
];

test.describe("site-wide SEO and cleanup", () => {
  test.beforeEach(({ page: _page }, info) => test.skip(info.project.name !== "desktop", "runs once"));

  test("removed service URLs redirect once, permanently, to /tv-repair", async ({ request }) => {
    for (const path of [...REMOVED_ROUTES, "/electronics-repair/some-old-page", "/electronics-repair/speaker-repair/extra"]) {
      const res = await request.get(path, { maxRedirects: 0 });
      expect(res.status(), path).toBe(301);
      expect(res.headers().location, path).toBe("/tv-repair");
    }
    // The destination answers directly, so there is no chain or loop.
    expect((await request.get("/tv-repair", { maxRedirects: 0 })).status()).toBe(200);

    const withQuery = await request.get("/electronics-repair/speaker-repair?utm_source=old", { maxRedirects: 0 });
    expect(withQuery.headers().location).toBe("/tv-repair?utm_source=old");

    // A trailing slash takes one extra framework redirect, then arrives.
    for (const path of ["/electronics-repair/", "/electronics-repair/speaker-repair/"]) {
      const res = await request.get(path, { maxRedirects: 2 });
      expect(res.status(), path).toBe(200);
      expect(new URL(res.url()).pathname, path).toBe("/tv-repair");
    }
    // Look-alike addresses are not captured.
    expect((await request.get("/electronics-repairs", { maxRedirects: 0 })).status()).toBe(404);
  });

  test("a visitor on an old service URL lands on the TV repair page", async ({ page }) => {
    const res = await page.goto("/electronics-repair/home-theatre-repair");
    expect(res?.status()).toBe(200);
    await expect(page).toHaveURL(/\/tv-repair$/);
    await expect(page.locator("h1")).toHaveText("TV Repair Services");
  });

  test("sitemap lists exactly the retained pages; canonicals, titles, descriptions, schema and links are consistent", async ({ page, request }) => {
    test.setTimeout(240_000);
    const xml = await (await request.get("/sitemap.xml")).text();
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
    const paths = urls.map((u) => u.pathname);
    expect([...paths].sort()).toEqual([...PUBLIC_ROUTES].sort());
    expect(xml).not.toMatch(/electronics-repair/);
    const origin = new URL(expectedSiteUrl()).origin;
    expect(origin).not.toContain("localhost");
    expect([...new Set(urls.map((u) => u.origin))], "sitemap must use only the configured domain").toEqual([origin]);
    expect(await (await request.get("/robots.txt")).text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
    // Every listed URL answers directly: nothing in the sitemap redirects.
    // These loops fire many requests back to back. maxRetries repeats only a reset connection (ECONNRESET), never an HTTP response.
    for (const path of paths) expect((await request.get(path, { maxRedirects: 0, maxRetries: 2 })).status(), path).toBe(200);

    const titles = new Set<string>();
    const links = new Set<string>();
    for (const path of paths) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(200);
      const canonical = new URL((await page.locator('link[rel="canonical"]').getAttribute("href"))!);
      expect(`${canonical.origin}${canonical.pathname}`, path).toBe(`${origin}${path}`);
      const title = await page.title();
      expect(titles.has(title), `duplicate title: ${title}`).toBe(false);
      titles.add(title);
      expect((await page.locator('meta[name="description"]').getAttribute("content"))!.length, path).toBeGreaterThan(50);
      expect(await page.locator('meta[name="robots"][content*="noindex"]').count(), path).toBe(0);

      // Metadata and business/service schema. FAQ schema is left out: TV troubleshooting answers
      // may mention connected devices such as a soundbar or set top box.
      const meta = await page.locator("head title, head meta[content]").evaluateAll((els) => els.map((e) => e.getAttribute("content") ?? e.textContent).join(" | "));
      const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((t) => JSON.parse(t)).filter((x) => x["@type"] !== "FAQPage");
      expect(`${meta} | ${JSON.stringify(ld)}`, path).not.toMatch(/speaker|amplifier|projector|home theat|set[- ]top|dvd|blu-?ray|electronics ?repair(?!s)|ElectronicsRepair/i);
      expect(await page.locator("body").innerText(), path).not.toMatch(REMOVED_TEXT);
      const absolute = `${await page.locator('head link[rel="canonical"], head meta[property="og:url"], head meta[property="og:image"], head meta[name="twitter:image"]').evaluateAll((els) => els.map((e) => e.getAttribute("href") ?? e.getAttribute("content")).join(" "))} ${(await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ")}`;
      for (const [url] of absolute.matchAll(/https?:\/\/[^\s"<>]+/g)) {
        if (!/^https:\/\/(schema\.org|www\.google\.com)/.test(url)) expect(new URL(url).origin, `${path}: ${url}`).toBe(origin);
      }
      for (const h of await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")!.split("#")[0]))) links.add(h);
    }
    const pathSet = new Set(paths);
    for (const href of links) {
      expect(href).not.toMatch(/^\/electronics-repair/);
      if (!pathSet.has(href)) {
        expect((await request.get(href, { maxRetries: 2 })).status(), href).toBe(200);
      }
    }
  });

  test("homepage metadata and business schema focus on TV repair in the service areas", async ({ page }) => {
    await page.goto("/");
    expect(await page.title()).toBe("TV Repair in Secunderabad - LED, Smart & OLED TVs | Veenus Electronics");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /TV repair in Secunderabad and surrounding areas/);
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((t) => JSON.parse(t));
    const business = ld.find((x) => x["@type"] === "LocalBusiness");
    expect(business.areaServed.map((a: { name: string }) => a.name)).toEqual(AREAS);
    expect([business.telephone].flat()[0]).toBe("+916300473113");
    expect(business).not.toHaveProperty("openingHours");
  });
});
