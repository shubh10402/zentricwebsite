import { defineConfig, devices } from "@playwright/test";

// PW_PORT=3000 points the tests at a running `next dev` while building; the default is a production server.
const PORT = Number(process.env.PW_PORT ?? 3124);

/**
 * V2 acceptance tests (spec section 12). Uses the installed Google Chrome
 * (channel "chrome"), so no Playwright browser download is needed.
 * Run `npm run build:test` first (a build with sample blog posts); the tests start the server themselves.
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: [["list"]],
  timeout: 45_000,
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: "chrome",
    trace: "off",
  },
  projects: [
    { name: "desktop-light", use: { ...devices["Desktop Chrome"], channel: "chrome", viewport: { width: 1440, height: 900 }, colorScheme: "light" } },
    { name: "desktop-dark", use: { ...devices["Desktop Chrome"], channel: "chrome", viewport: { width: 1440, height: 900 }, colorScheme: "dark" } },
    { name: "mobile-light", use: { channel: "chrome", viewport: { width: 360, height: 800 }, colorScheme: "light", hasTouch: true, isMobile: true } },
    { name: "mobile-dark", use: { channel: "chrome", viewport: { width: 360, height: 800 }, colorScheme: "dark", hasTouch: true, isMobile: true } },
    { name: "desktop-reduced", use: { ...devices["Desktop Chrome"], channel: "chrome", viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" } },
  ],
  webServer: {
    command: `node tests/fake-sanity.mjs start -p ${PORT}`,
    port: PORT,
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
