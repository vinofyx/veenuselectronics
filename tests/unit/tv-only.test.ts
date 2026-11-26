import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { envBusiness, allPhones, allWhatsApps, telHref, whatsappHref, fullAddress } from "../../src/config/business";
import { mainNav, footerLinks } from "../../src/config/navigation";
import { STATIC_SERVICE_AREAS } from "../../src/config/service-areas";
import { brands, brandDirectory } from "../../src/content/brands";
import { getGeneralFaqs } from "../../src/content/faqs";
import { BRANDS, EQUIPMENT_TYPES } from "../../src/lib/constants";
import { photos, photoSrc } from "../../src/config/images";
import { resolveSiteUrl } from "../e2e/site-url";

const ROOT = path.resolve(__dirname, "../..");

const BRAND_ORDER = ["Sony", "LG", "Samsung", "Panasonic", "OnePlus", "Vu", "Hisense", "Xiaomi", "Haier", "TCL"];

const AREAS = [
  "Secunderabad",
  "Karkhana",
  "Tirumalagiri",
  "Alwal",
  "Suchitra",
  "Kompally",
  "Bowenpally",
  "ECIL",
  "Yapral",
  "Sainikpuri",
  "Kapra",
  "Saket",
  "Dammaiguda",
  "Balaji Nagar",
  "Kowkoor",
];

/** Non-TV repair services removed from the business. */
const REMOVED = /home[- ]theat(er|re)[- ]repair|speaker[- ]repair|amplifier[- ]repair|projector[- ]repair|(dvd|blu-?ray)[ a-z&-]*repair|set[- ]?top[- ]?box[- ]repair|electronics-repair|electronics repair(?!s it)/i;

function sourceFiles(dir: string, out: string[] = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) sourceFiles(p, out);
    else if (/\.(tsx?|css)$/.test(f)) out.push(p);
  }
  return out;
}

describe("TV brand order", () => {
  it("uses the client's order", () => {
    assert.deepEqual(BRANDS.filter((b) => b !== "Other"), BRAND_ORDER);
    assert.deepEqual(envBusiness().brands, BRAND_ORDER);
    assert.deepEqual(brandDirectory(envBusiness().brands).map((b) => b.name), BRAND_ORDER);
  });

  it("keeps the existing brand pages, in the same order", () => {
    assert.deepEqual(brands.map((b) => b.brand), BRAND_ORDER.filter((b) => b !== "Vu"));
  });

  it("links each brand to its own page, and gives Vu no made-up URL", () => {
    const slugs = Object.fromEntries(brandDirectory(BRAND_ORDER).map((b) => [b.name, b.page?.slug]));
    assert.deepEqual(slugs, {
      Sony: "sony-tv-repair",
      LG: "lg-tv-repair",
      Samsung: "samsung-tv-repair",
      Panasonic: "panasonic-tv-repair",
      OnePlus: "oneplus-tv-repair",
      Vu: undefined,
      Hisense: "hisense-tv-repair",
      Xiaomi: "mi-tv-repair",
      Haier: "haier-tv-repair",
      TCL: "tcl-tv-repair",
    });
  });

  it("lists brands in order in the general FAQ", () => {
    const answer = getGeneralFaqs(envBusiness()).find((f) => /brands/i.test(f.q))!.a;
    assert.ok(answer.includes("Sony, LG, Samsung, Panasonic, OnePlus, Vu, Hisense, Xiaomi, Haier and TCL"), answer);
    assert.match(answer, /not an authorised service centre/i);
  });
});

describe("service areas", () => {
  it("lists exactly the 15 confirmed localities, spelled and ordered as supplied", () => {
    assert.deepEqual(STATIC_SERVICE_AREAS.map((a) => a.area_name), AREAS);
  });
});

describe("TV repair only", () => {
  it("offers TV equipment types only", () => {
    for (const e of EQUIPMENT_TYPES) assert.ok(e === "Other" || e.endsWith("TV"), e);
  });

  it("has no non-TV service in navigation or FAQs", () => {
    const text = JSON.stringify([mainNav, footerLinks, getGeneralFaqs(envBusiness())]);
    assert.doesNotMatch(text, REMOVED);
    assert.doesNotMatch(text, /Other Electronics|projector|DVD player/i);
  });

  it("has no removed service names or URLs anywhere in the source", () => {
    const hits = sourceFiles(path.join(ROOT, "src")).filter((f) => REMOVED.test(fs.readFileSync(f, "utf8")));
    assert.deepEqual(hits.map((f) => path.relative(ROOT, f)), []);
  });

  it("has no route folder for non-TV services", () => {
    assert.equal(fs.existsSync(path.join(ROOT, "src/app/(site)/electronics-repair")), false);
  });
});

describe("image files", () => {
  it("has every size and format of every configured photo", () => {
    const missing = Object.values(photos)
      .flatMap((p) => p.widths.flatMap((w) => [photoSrc(p, w, "avif"), photoSrc(p, w, "webp")]))
      .filter((src) => !fs.existsSync(path.join(ROOT, "public", src)));
    assert.deepEqual(missing, []);
  });

  it("no longer ships the two photos without verified permission", () => {
    const files = fs.readdirSync(path.join(ROOT, "public/images/photos"));
    assert.deepEqual(files.filter((f) => /^tv-repair-(board-testing|open-back-diagnosis)/.test(f)), []);
  });
});

describe("expected site URL used by the browser tests", () => {
  const ci = "https://ci.veenus.invalid";

  it("follows the configured NEXT_PUBLIC_SITE_URL, without a trailing slash", () => {
    assert.equal(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: `${ci}/` }), ci);
  });

  it("lets E2E_SITE_URL describe a deployed site", () => {
    const env = { E2E_SITE_URL: "https://preview.example.test", NEXT_PUBLIC_SITE_URL: ci };
    assert.equal(resolveSiteUrl(env, "https://some-preview.vercel.app"), "https://preview.example.test");
  });

  it("uses the Vercel production URL when no site URL is set", () => {
    assert.equal(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "project.vercel.app" }), "https://project.vercel.app");
  });

  it("falls back to localhost only for a local server", () => {
    assert.equal(resolveSiteUrl({}, "http://localhost:3100"), "http://localhost:3000");
    assert.throws(() => resolveSiteUrl({}, "https://some-preview.vercel.app"), /set E2E_SITE_URL/);
  });

  it("rejects a malformed value", () => assert.throws(() => resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "not a url" })));
});

describe("redirects for removed services", () => {
  const redirects = async () => {
    // @ts-expect-error - the Next.js config is plain JavaScript without type declarations
    const config = (await import("../../next.config.mjs")).default;
    return (await config.redirects()) as { source: string; destination: string; statusCode?: number }[];
  };

  it("sends every old electronics-repair URL to /tv-repair with a 301", async () => {
    assert.deepEqual(await redirects(), [{ source: "/electronics-repair/:path*", destination: "/tv-repair", statusCode: 301 }]);
  });

  it("cannot loop or capture a retained TV page", async () => {
    for (const r of await redirects()) {
      const prefix = r.source.split("/:")[0];
      assert.ok(!r.destination.startsWith(prefix), "destination matches its own source");
      assert.ok(!["/tv-repair", "/tv-problems", "/tv-brand-repair"].some((p) => p.startsWith(prefix)), r.source);
    }
  });
});

describe("confirmed contact details", () => {
  const b = envBusiness();

  it("keeps +91 6300985787 as the alternate number", () => {
    assert.equal(allPhones(b)[1].href, "tel:+916300985787");
    assert.equal(allPhones(b)[1].display, "+91 6300985787");
    assert.ok(allWhatsApps(b)[1].href.startsWith("https://wa.me/916300985787"));
  });

  it("puts +91 6300473113 first for calls and WhatsApp", () => {
    assert.equal(b.phoneDisplay, "+91 6300473113");
    assert.equal(telHref(b), "tel:+916300473113");
    assert.ok(whatsappHref(b).startsWith("https://wa.me/916300473113?text="));
    assert.equal(allPhones(b)[0].href, "tel:+916300473113");
    assert.ok(allWhatsApps(b)[0].href.startsWith("https://wa.me/916300473113"));
  });

  it("shows the configured email and address without environment variables", () => {
    assert.ok(b.email.includes("@"));
    assert.match(fullAddress(b), /Doventon Road, Bollaram, PIN 500010/);
  });

  it("invents no working hours", () => assert.equal(b.workingHours, ""));
});

describe("footer", () => {
  const footer = fs.readFileSync(path.join(ROOT, "src/components/layout/Footer.tsx"), "utf8");

  it("uses the new copyright line and drops the old sentence", () => {
    assert.ok(footer.includes("&copy; {year} {b.name}. All Rights Reserved."));
    assert.doesNotMatch(footer, /not an authorised service centre/i);
  });

  it("keeps the independent-service disclosure on brand pages and brand lists", () => {
    for (const f of ["src/components/blocks.tsx", "src/components/sections.tsx"]) {
      assert.match(fs.readFileSync(path.join(ROOT, f), "utf8"), /not an authorised service centre/i, f);
    }
  });
});
