import { expect, test, type Page } from "@playwright/test";

/** Phone fixes: the top bar, the menu and the hero's phone. */
const isMobile = () => test.info().project.name.startsWith("mobile");

/** A real touch on the menu button. Playwright's own tap() first scrolls the page, even for a sticky header. */
async function touchMenuButton(page: Page) {
  await page.waitForFunction(() => (window as { __ztReady?: boolean }).__ztReady); // scripts have started
  const burger = page.locator(".burger");
  const open = (await burger.getAttribute("aria-expanded")) === "true";
  const r = (await burger.boundingBox())!;
  await page.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2);
  await expect(burger).toHaveAttribute("aria-expanded", String(!open));
}

test.describe("phone top bar and menu", () => {
  test.beforeEach(() => test.skip(!isMobile(), "mobile only"));

  test("the top bar stays put when the menu opens part-way down the page", async ({ page }) => {
    await page.goto("/");
    // Smooth scrolling has started: its own scroll lock is part of what is tested.
    await expect(page.locator("html")).toHaveClass(/lenis/);
    await page.evaluate(() => window.scrollTo(0, 900));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(900);
    await touchMenuButton(page);
    await expect(page.locator("#mob")).toHaveClass(/open/);
    await page.waitForTimeout(400);
    expect(await page.locator("header.nav").evaluate((h) => Math.round(h.getBoundingClientRect().top))).toBe(0);
    await expect(page.getByRole("button", { name: "Close menu" })).toBeInViewport();
    // The page behind is locked and keeps its place.
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY)).toBe("hidden");
    expect(await page.evaluate(() => window.scrollY)).toBe(900);
    await touchMenuButton(page);
    await expect(page.locator("#mob")).not.toHaveClass(/open/);
    expect(await page.evaluate(() => window.scrollY)).toBe(900);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY)).not.toBe("hidden");
  });

  test("without smooth scrolling (reduced motion) the menu still locks the page", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 900));
    await touchMenuButton(page);
    await expect(page.locator("#mob")).toHaveClass(/open/);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY)).toBe("hidden");
    expect(await page.locator("header.nav").evaluate((h) => Math.round(h.getBoundingClientRect().top))).toBe(0);
  });

  test("Plan your project comes right after the services in the menu", async ({ page }) => {
    await page.goto("/");
    await touchMenuButton(page);
    const names = await page.locator("#mob a").allInnerTexts();
    const at = names.findIndex((n) => n.trim() === "Plan your project");
    expect(names[at - 1].trim()).toBe("Website Maintenance");
    expect(names[at + 1].trim()).toBe("About");
    expect(names.filter((n) => n.trim() === "Plan your project")).toHaveLength(1);
    await page.locator("#mob .btn").tap();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.locator("#mob")).not.toHaveClass(/open/);
  });

  for (const width of [320, 360, 393, 430, 768]) {
    test(`the plan button is always in the top bar at ${width}px, with room around it`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      const cta = page.locator(".nav-cta");
      const check = async () => {
        await expect(cta).toBeInViewport({ ratio: 1 });
        const [logo, btn, burger] = await Promise.all(
          [".nav .brand-logo", ".nav-cta", ".burger"].map((s) => page.locator(s).evaluate((e) => e.getBoundingClientRect().toJSON())),
        );
        expect(btn.left - logo.right).toBeGreaterThanOrEqual(8);
        expect(burger.left - btn.right).toBeGreaterThanOrEqual(6);
        expect(burger.right).toBeLessThanOrEqual(width - 16);
        expect(btn.height).toBeGreaterThanOrEqual(40);
        expect(logo.width).toBeGreaterThanOrEqual(110);
      };
      await check();
      await page.evaluate(() => window.scrollTo(0, 900));
      await check();
      await touchMenuButton(page);
      await page.waitForTimeout(400);
      await check();
    });
  }
});

test.describe("hero phone", () => {
  test("has a status bar, and nothing sits under the camera or over the button", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" }); // the finished picture, with the notification
    await page.goto("/");
    await page.locator(".hero .toast.in").waitFor();
    await page.waitForTimeout(900);
    const box = (s: string) => page.locator(`.hero .pw ${s}`).evaluate((e) => e.getBoundingClientRect().toJSON());
    const [island, time, glyphs, logo, headline, button, toast, screen, home] = await Promise.all(
      [".pf-island", ".pf-time", ".pf-glyphs", ".m-logo", ".m-h", ".m-btn", ".toast", ".site", ".pf-home"].map(box),
    );
    expect(time.right).toBeLessThan(island.left);
    expect(glyphs.left).toBeGreaterThan(island.right);
    expect(glyphs.right).toBeLessThan(screen.right);
    expect(logo.top).toBeGreaterThan(island.bottom);
    expect(toast.top).toBeGreaterThan(island.bottom);
    expect(toast.bottom).toBeLessThanOrEqual(headline.top);
    expect(button.bottom).toBeLessThan(home.top);
    expect(home.bottom).toBeLessThan(screen.bottom);
  });

  test("no text in the phone is cut off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.locator(".hero .toast.in").waitFor();
    const cut = await page.locator(".hero .pw [data-t]").evaluateAll((els) =>
      els.filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline").map((e) => e.getAttribute("data-t")),
    );
    expect(cut).toEqual([]);
  });
});
