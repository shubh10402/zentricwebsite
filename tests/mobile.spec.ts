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

  test("Services is a dropdown: closed at first, opens and closes on a tap", async ({ page }) => {
    await page.goto("/");
    await touchMenuButton(page);
    const toggle = page.locator("#mob").getByRole("button", { name: "Services" });
    const list = page.locator("#mob-services");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(list.getByRole("link")).toHaveCount(0); // closed: not reachable by keyboard or screen reader
    await toggle.tap();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(list.getByRole("link")).toHaveCount(11); // all services, plus the ten of them
    await expect(list.getByRole("link").first()).toHaveAttribute("href", "/services");
    await expect(list.getByRole("link").last()).toBeVisible();
    await expect(page.locator("#mob")).toHaveClass(/open/); // the menu itself stays open
    await toggle.tap();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(list.getByRole("link")).toHaveCount(0);
    // A service opens its page and closes the menu; next time Services starts closed again.
    await toggle.tap();
    await list.getByRole("link", { name: "SEO Services" }).tap();
    await expect(page).toHaveURL(/\/services\/seo$/);
    await expect(page.locator("#mob")).not.toHaveClass(/open/);
    await touchMenuButton(page);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("with Services open, a finger swipe scrolls the menu to its end; no scroll bar, page stays still", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 664 });
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/lenis/); // it used to block the swipe
    await touchMenuButton(page);
    await page.locator("#mob").getByRole("button", { name: "Services" }).tap();
    await page.waitForTimeout(500);
    const cdp = await page.context().newCDPSession(page);
    for (let swipe = 0; swipe < 2; swipe++) {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 190, y: 600 }] });
      for (let y = 585; y >= 150; y -= 15) {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 190, y }] });
        await page.waitForTimeout(8);
      }
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await page.waitForTimeout(300);
    }
    await expect(page.locator("#mob .btn")).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    expect(await page.locator("#mob").evaluate((m) => getComputedStyle(m).scrollbarWidth)).toBe("none");
  });

  test("Plan your project is at the bottom of the menu, and the closed menu fits the screen", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 664 }); // an iPhone with Safari's bars showing
    await page.goto("/");
    await touchMenuButton(page);
    const names = (await page.locator("#mob nav > *").evaluateAll((els) => els.map((e) => (e.id ? "" : (e.textContent ?? "").trim())))).filter(Boolean);
    expect(names).toEqual(["Home", "Services", "About", "Blog", "Contact", "Plan your project"]);
    await expect(page.locator("#mob .btn")).toBeInViewport({ ratio: 1 });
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
