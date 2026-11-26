import path from "node:path";
import { loadEnvConfig } from "@next/env";

type Env = Record<string, string | undefined>;

const isLocal = (url: string) => !url || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/?$/.test(url);

/**
 * The site URL the tested server is configured to use in canonical URLs, the sitemap and robots.txt.
 * It comes from configuration, never from the pages under test, so a wrong domain still fails.
 *
 *   1. E2E_SITE_URL                  - state it explicitly (use this for a deployed site, e.g. a Vercel Preview)
 *   2. NEXT_PUBLIC_SITE_URL          - what CI and local builds are configured with
 *   3. VERCEL_PROJECT_PRODUCTION_URL - the app's own fallback on Vercel
 *   4. http://localhost:3000         - the app's last fallback, for a local server only
 */
export function resolveSiteUrl(env: Env, baseUrl = env.E2E_BASE_URL ?? ""): string {
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const url =
    env.E2E_SITE_URL?.trim() ||
    env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (vercel ? `https://${vercel}` : "") ||
    (isLocal(baseUrl) ? "http://localhost:3000" : "");
  if (!url) {
    throw new Error(`Testing ${baseUrl}: set E2E_SITE_URL to the site URL configured on that deployment (its NEXT_PUBLIC_SITE_URL, or its Vercel production URL).`);
  }
  new URL(url); // fail loudly on a malformed value
  return url.replace(/\/$/, "");
}

/** resolveSiteUrl for the current test run. A local server reads the same .env files as `next start`. */
export function expectedSiteUrl(): string {
  const baseUrl = process.env.E2E_BASE_URL ?? "";
  // Variables already set in the environment take precedence over the files, as in Next.js.
  if (isLocal(baseUrl)) loadEnvConfig(path.resolve(__dirname, "../.."), false, { info: () => {}, error: console.error });
  return resolveSiteUrl(process.env, baseUrl);
}
