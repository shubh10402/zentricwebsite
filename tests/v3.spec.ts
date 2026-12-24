import { expect, test, type Page } from "@playwright/test";
import { cardStyle, progressState } from "../src/components/sections/deckMotion";

/** Scrolls with real wheel events (Lenis ignores programmatic scrollTo) until scrollY is near y. */
async function wheelTo(page: Page, y: number) {
  for (let i = 0; i < 60; i++) {
    const delta = y - (await page.evaluate(() => window.scrollY));
    if (Math.abs(delta) < 30) break;
    await page.mouse.wheel(0, Math.max(-700, Math.min(700, delta)));
    await page.waitForTimeout(120);
  }
}

/** Document scroll range during which the process section is pinned. */
async function pinRange(page: Page) {
  return page.locator(".pin-spacer").evaluate((spacer: HTMLElement) => {
    const top = spacer.getBoundingClientRect().top + window.scrollY;
    const section = spacer.firstElementChild as HTMLElement;
    return { start: top, end: top + spacer.offsetHeight - section.offsetHeight };
  });
}

const onIndex = (page: Page) =>
  page.locator(".deck-c").evaluateAll((cs) => cs.findIndex((c) => c.classList.contains("on")));

// Round 3 (2026-12-17): theme switch, hero timing, process deck, CMS demo,
// counting SEO numbers, bento entrance, closing band, planner, menu, copy.

const project = () => test.info().project.name;
const isMobile = () => project().startsWith("mobile");
const isReduced = () => project().endsWith("reduced");

const bg = (page: Page, sel = "body") =>
  page.locator(sel).first().evaluate((e) => getComputedStyle(e).backgroundColor);

/** Opens the theme edge tab the way the visitor would: tap on phones, hover elsewhere. */
async function openThemeTab(page: Page) {
  const handle = page.getByRole("button", { name: /colour theme/i });
  // Scripts are ready once the tab has measured its panel.
  await expect(page.locator(".theme-tab")).toHaveAttribute("style", /--tt-panel/);
  if (isMobile()) await handle.tap();
  else await handle.hover();
  await expect(page.getByRole("radio", { name: "Light" })).toBeVisible();
  return handle;
}

test.describe("theme switch", () => {
  test("edge tab sits on the right edge, mid-screen, and slides out to Light | Dark", async ({ page }) => {
    await page.goto("/");
    const handle = page.getByRole("button", { name: /colour theme/i });
    await expect(page.getByRole("radio", { name: "Dark" })).toBeHidden();
    const box = (await handle.boundingBox())!;
    const vw = await page.evaluate(() => document.documentElement.clientWidth);
    expect(Math.abs(box.x + box.width - vw)).toBeLessThanOrEqual(2);
    const vh = page.viewportSize()!.height;
    expect(Math.abs(box.y + box.height / 2 - vh / 2)).toBeLessThan(40);
    expect(await page.locator(".theme-tab").evaluate((e) => getComputedStyle(e).position)).toBe("fixed");
    await openThemeTab(page);
    await expect(page.getByRole("radio", { name: "Dark" })).toBeVisible();
  });

  test("choosing Dark sets the theme, colours the page and survives a reload", async ({ page }) => {
    await page.goto("/");
    await openThemeTab(page);
    await page.getByRole("radio", { name: "Dark" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.getByRole("radio", { name: "Dark" })).toHaveAttribute("aria-checked", "true");
    await expect.poll(() => bg(page)).toBe("rgb(12, 14, 18)");
    const metas = await page.locator('meta[name="theme-color"]').evaluateAll((ms) => ms.map((m) => m.getAttribute("content")?.toUpperCase()));
    expect(metas.length).toBeGreaterThan(0);
    for (const m of metas) expect(m).toBe("#0C0E12");
    // Set before first paint: already there when the HTML has been parsed.
    await page.reload({ waitUntil: "domcontentloaded" });
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe("dark");
    await expect.poll(() => bg(page)).toBe("rgb(12, 14, 18)");
  });

  test("with no choice the device decides; a choice then overrides the device", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.dataset.theme ?? null)).toBeNull();
    await expect.poll(() => bg(page)).toBe("rgb(12, 14, 18)");
    await openThemeTab(page);
    await expect(page.getByRole("radio", { name: "Dark" })).toHaveAttribute("aria-checked", "true");
    await page.getByRole("radio", { name: "Light" }).click();
    await expect.poll(() => bg(page)).toBe("rgb(247, 247, 244)");
    // Ink sections stay ink in the light theme.
    expect(await bg(page, ".dark-band")).toBe("rgb(14, 16, 20)");
  });

  test("keyboard: focusing the tab opens it, Escape closes it", async ({ page }) => {
    test.skip(isMobile(), "keyboard path");
    await page.goto("/");
    const handle = page.getByRole("button", { name: /colour theme/i });
    await expect(page.locator(".theme-tab")).toHaveAttribute("style", /--tt-panel/);
    await handle.focus();
    await expect(handle).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("radio", { checked: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(handle).toHaveAttribute("aria-expanded", "false");
    await expect(handle).toBeFocused();
  });
});

test.describe("hero timing", () => {
  /** Freezes the fake clock and restarts the hero cycle (Pause, Play) so times are exact; returns 100 ms in. */
  async function heroFromTop(page: Page) {
    await page.clock.install();
    await page.goto("/");
    const stage = page.locator(".hero .stage");
    await stage.scrollIntoViewIfNeeded();
    await expect(stage).toHaveClass(/\bgo\b/, { timeout: 15_000 });
    // A full second ahead, so a busy machine never asks the clock to go back in time.
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
    const hero = page.locator(".hero");
    await hero.getByRole("button", { name: "Pause hero animation" }).click();
    await hero.getByRole("button", { name: "Play hero animation" }).click();
    await page.clock.runFor(100);
    await expect(stage).toHaveClass(/\bgo\b/);
    return stage;
  }

  test("every stage lasts 5 seconds, with no progress line in the step pills, then the next build fades in", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    const stage = await heroFromTop(page);
    const first = await stage.getAttribute("data-variant");
    const steps = page.locator(".hero .stepper li");
    await expect(steps.nth(0)).toHaveClass(/\bon\b/);
    await expect(page.locator(".hero .stepper .fill")).toHaveCount(0);
    // Design at 5 s and Live at 10 s (checked half a second either side).
    await page.clock.runFor(4400); // 4.5 s
    await expect(stage).not.toHaveClass(/\bst\b/);
    await page.clock.runFor(1000); // 5.5 s
    await expect(stage).toHaveClass(/\bst\b/);
    await expect(steps.nth(1)).toHaveClass(/\bon\b/);
    await expect(steps.nth(0)).toHaveClass(/\bdone\b/);
    await page.clock.runFor(4000); // 9.5 s
    await expect(stage).not.toHaveClass(/\blv\b/);
    await page.clock.runFor(1000); // 10.5 s
    await expect(stage).toHaveClass(/\blv\b/);
    // Live holds its 5 s, fades, and the other variant builds from 15 s.
    await page.clock.runFor(4000); // 14.5 s
    await expect(stage).toHaveAttribute("data-variant", first!);
    await page.clock.runFor(1000); // 15.5 s
    await expect(stage).not.toHaveAttribute("data-variant", first!);
    await expect(stage).toHaveClass(/\bgo\b/);
    await expect(stage).not.toHaveClass(/\bst\b/);
  });

  test("Pause during the fade holds a complete frame", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    const stage = await heroFromTop(page);
    await page.clock.runFor(14_750); // 14.85 s: fading out
    await expect(stage).toHaveClass(/\bfade\b/);
    await page.getByRole("button", { name: "Pause hero animation" }).click();
    await expect(stage).not.toHaveClass(/\bfade\b/);
    await expect(stage).toHaveClass(/\blv\b/);
    await page.clock.runFor(3000);
    await expect(stage).toHaveClass(/\blv\b/);
  });

  test("without scripts the hero shows the wireframe, not an empty frame", async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(`${baseURL}/`);
    const op = await page.locator(".hero .stage .m").first().evaluate((e) => getComputedStyle(e).opacity);
    expect(op).toBe("1");
    await ctx.close();
  });
});

test.describe("process deck", () => {
  test("desktop: six cards in a pile, the first on top, each with its number and what you get", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "desktop with motion only");
    await page.goto("/");
    await expect(page.locator(".proc")).toHaveClass(/gsap/, { timeout: 10_000 });
    const cards = page.locator(".deck-c");
    await expect(cards).toHaveCount(6);
    await expect(cards.nth(0)).toHaveClass(/\bon\b/);
    for (let i = 0; i < 6; i++) {
      await expect(cards.nth(i)).toContainText(`0${i + 1} / 06`);
      await expect(cards.nth(i)).toContainText("You get:");
    }
    // The next card peeks out below the top one, slightly smaller.
    await page.locator("#h-proc").scrollIntoViewIfNeeded();
    const b0 = (await cards.nth(0).boundingBox())!;
    const b1 = (await cards.nth(1).boundingBox())!;
    expect(b1.y + b1.height).toBeGreaterThan(b0.y + b0.height + 8);
    expect(b1.width).toBeLessThan(b0.width);
    await expect(page.locator(".proc .prog .dot")).toHaveCount(6);
    await expect(page.locator(".proc .prog .dot.on")).toHaveCount(1);
  });

  test("scrolling lifts the top card away and brings the next one forward; the dots follow", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "desktop with motion only");
    await page.goto("/");
    await expect(page.locator(".proc")).toHaveClass(/gsap/, { timeout: 10_000 });
    await page.mouse.move(700, 450);
    const { start } = await pinRange(page);
    await wheelTo(page, start + 200);
    await page.waitForTimeout(1800);
    const k = await onIndex(page);
    expect(k).toBeGreaterThanOrEqual(0);
    expect(k).toBeLessThan(4);
    await page.mouse.wheel(0, 120);
    await page.waitForTimeout(2000);
    const cards = page.locator(".deck-c");
    await expect(cards.nth(k + 1)).toHaveClass(/\bon\b/);
    await expect(cards.nth(k)).toHaveClass(/\bgone\b/);
    expect(Number(await cards.nth(k).evaluate((c) => getComputedStyle(c).opacity))).toBeLessThan(0.1);
    await expect(page.locator(".proc .prog .dot.on")).toHaveCount(k + 2);
  });

  test("after a fast flick the top card and the dots agree", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "desktop with motion only");
    await page.goto("/");
    await expect(page.locator(".proc")).toHaveClass(/gsap/, { timeout: 10_000 });
    await page.mouse.move(700, 450);
    const { start } = await pinRange(page);
    await wheelTo(page, start + 50);
    await page.mouse.wheel(0, 1600);
    await page.waitForTimeout(2500);
    const k = await onIndex(page);
    expect(k).toBeGreaterThan(0);
    await expect(page.locator(".proc .prog .dot.on")).toHaveCount(k + 1);
  });

  test("phones and tablets: the cards pile up as you scroll, nothing pins", async ({ page }) => {
    test.skip(isReduced() || (!isMobile() && project() !== "desktop-light"), "phones, plus one tablet run");
    if (!isMobile()) await page.setViewportSize({ width: 820, height: 1180 });
    await page.goto("/");
    await page.locator("#h-proc").scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
    const pos = await page.locator(".deck-c").evaluateAll((cs) => cs.map((c) => getComputedStyle(c).position));
    expect(pos).toEqual(Array(6).fill("sticky"));
    const tops = await page.locator(".deck-c").evaluateAll((cs) => cs.map((c) => parseFloat(getComputedStyle(c).top)));
    for (let i = 1; i < tops.length; i++) expect(tops[i]).toBeGreaterThan(tops[i - 1]);
  });

  test("reduced motion: a plain list of the six steps", async ({ page }) => {
    test.skip(!isReduced(), "reduced-motion project only");
    await page.goto("/");
    await page.locator("#h-proc").scrollIntoViewIfNeeded();
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
    const boxes = await page.locator(".deck-c").evaluateAll((cs) =>
      cs.map((c) => ({ pos: getComputedStyle(c).position, top: c.getBoundingClientRect().top, h: c.getBoundingClientRect().height })),
    );
    expect(boxes).toHaveLength(6);
    for (let i = 0; i < 6; i++) expect(boxes[i].pos).toBe("static");
    for (let i = 1; i < 6; i++) expect(boxes[i].top).toBeGreaterThanOrEqual(boxes[i - 1].top + boxes[i - 1].h - 1);
  });
});

test.describe("manage tab: CMS demo", () => {
  const openManage = async (page: Page) => {
    await page.goto("/");
    await page.locator("#services-tabs").scrollIntoViewIfNeeded();
    await page.getByRole("tab", { name: "Manage" }).click();
  };

  test("the demo is not loaded until the Manage tab opens", async ({ page }) => {
    await page.goto("/");
    await page.locator("#services-tabs").scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await expect(page.locator("#p-manage .ss-stage")).toHaveCount(0);
    await page.getByRole("tab", { name: "Manage" }).click();
    await expect(page.locator("#p-manage .ss-stage")).toHaveCount(1, { timeout: 10_000 });
  });

  test("the demo arrives styled: the kit's and its own CSS both load with it", async ({ page }) => {
    await openManage(page);
    const demo = page.locator("#p-manage .cms-demo");
    await expect(demo.locator(".ss-stage")).toHaveCount(1, { timeout: 10_000 });
    // Kit CSS: the window is drawn with its chrome; demo CSS: the window and phone are placed.
    const look = await demo.evaluate((d) => {
      const css = (sel: string, prop: string) => {
        const el = d.querySelector(sel);
        return el ? getComputedStyle(el).getPropertyValue(prop) : "missing";
      };
      return {
        window: css(".cd-window", "position"),
        phone: css(".cd-phone", "position"),
        stageOverflow: css(".ss-stage", "overflow"),
        windowRadius: css(".cd-window", "border-top-left-radius"),
      };
    });
    expect(look.window).toBe("absolute");
    expect(look.phone).toBe("absolute");
    expect(look.stageOverflow).toBe("hidden");
    expect(parseFloat(look.windowRadius)).toBeGreaterThan(0);
  });

  test("a new page is published and lands on the phone", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    await openManage(page);
    const demo = page.locator("#p-manage .cms-demo");
    await expect(demo.locator('[data-target="status"]')).toHaveText("Draft", { timeout: 10_000 });
    await expect(demo.locator('[data-target="status"]')).toHaveText("Live", { timeout: 15_000 });
    await expect(demo.getByText("Just published")).toBeVisible();
    await expect(demo.locator(".cd-phone .cd-new")).toBeVisible();
    await expect(demo.locator(".cd-phone .cd-new")).toContainText("Diwali gift boxes");
  });

  test("Pause CMS demo holds the finished frame; Play starts it again", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    await openManage(page);
    const pause = page.getByRole("button", { name: "Pause CMS demo" });
    await expect(pause).toBeVisible({ timeout: 10_000 });
    await pause.click();
    const demo = page.locator("#p-manage .cms-demo");
    await expect(demo.locator(".ss-stage")).toHaveAttribute("data-still");
    await expect(demo.locator('[data-target="status"]')).toHaveText("Live");
    await page.getByRole("button", { name: "Play CMS demo" }).click();
    await expect(demo.locator(".ss-stage")).not.toHaveAttribute("data-still");
  });

  test("reduced motion shows the finished frame with no cursor and no Pause", async ({ page }) => {
    test.skip(!isReduced(), "reduced-motion project only");
    await openManage(page);
    const demo = page.locator("#p-manage .cms-demo");
    await expect(demo.locator('[data-target="status"]')).toHaveText("Live", { timeout: 10_000 });
    await expect(demo.locator(".cd-phone .cd-new")).toBeVisible();
    await expect(demo.locator(".ss-cursor")).toHaveCount(0);
    await expect(page.getByRole("button", { name: /CMS demo/ })).toHaveCount(0);
  });

  test("the demo describes itself to screen readers and hides its drawing", async ({ page }) => {
    test.skip(project() !== "desktop-light", "one run");
    await openManage(page);
    const demo = page.locator("#p-manage .cms-demo");
    await expect(demo.locator(".cd-art")).toHaveAttribute("aria-hidden", "true", { timeout: 10_000 });
    await expect(demo.locator(".sr-only")).toContainText("published");
  });

  test("without scripts the maintenance page shows a still of the content system", async ({ browser, baseURL }) => {
    test.skip(project() !== "desktop-light", "one run");
    const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const p = await ctx.newPage();
    await p.goto("/services/website-maintenance");
    await expect(p.locator(".cms-poster")).toBeVisible();
    await expect(p.locator(".cms-poster")).toContainText("Diwali gift boxes");
    await ctx.close();
  });
});

test.describe("grow tab: SEO count-up", () => {
  const openGrow = async (page: Page) => {
    await page.goto("/");
    await page.locator("#services-tabs").scrollIntoViewIfNeeded();
    await page.getByRole("tab", { name: "Grow" }).click();
  };
  const num = (s: string | null) => Number((s ?? "").replace(/[^0-9]/g, ""));

  test("the visitors number counts up as the chart draws, then holds", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    await openGrow(page);
    const big = page.locator("#p-grow [data-cu]").first();
    const final = num(await big.getAttribute("data-cu"));
    expect(final).toBeGreaterThan(1000);
    // It starts when it is on screen (on phones the mock sits below the services list).
    await big.scrollIntoViewIfNeeded();
    await expect.poll(async () => num(await big.getAttribute("data-t")), { timeout: 2000, intervals: [50] }).toBeLessThan(final);
    await expect.poll(async () => num(await big.getAttribute("data-t")), { timeout: 4000 }).toBe(final);
    // Every counted value lands on its own target.
    for (const el of await page.locator("#p-grow [data-cu]").all()) {
      await expect(el).toHaveAttribute("data-t", (await el.getAttribute("data-cu"))!);
    }
  });

  test("reduced motion shows the final numbers at once", async ({ page }) => {
    test.skip(!isReduced(), "reduced-motion project only");
    await openGrow(page);
    await expect(page.locator("#p-grow [data-cu]")).not.toHaveCount(0);
    for (const el of await page.locator("#p-grow [data-cu]").all()) {
      await expect(el).toHaveAttribute("data-t", (await el.getAttribute("data-cu"))!);
    }
  });

  test("sample keywords don't lean on the city name", async ({ page }) => {
    await page.goto("/");
    const kws = await page.locator("#p-grow .kw td").evaluateAll((tds) => tds.map((t) => t.getAttribute("data-t") ?? ""));
    expect(kws.length).toBeGreaterThan(0);
    for (const k of kws) expect(k.toLowerCase()).not.toContain("ahmedabad");
  });
});

test.describe("why-us bento", () => {
  test("tiles rise in one after another as they come into view", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    await page.goto("/");
    const tiles = page.locator(".bento > .tile");
    await expect(tiles).toHaveCount(6);
    await page.waitForTimeout(300);
    expect(await tiles.first().evaluate((t) => getComputedStyle(t).opacity)).toBe("0");
    for (let i = 0; i < 6; i++) {
      await tiles.nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
    }
    await page.waitForTimeout(1200);
    const ops = await tiles.evaluateAll((ts) => ts.map((t) => getComputedStyle(t).opacity));
    expect(ops).toEqual(Array(6).fill("1"));
    const delays = await tiles.evaluateAll((ts) => ts.map((t) => parseFloat(getComputedStyle(t).animationDelay) || 0));
    expect(Math.max(...delays)).toBeLessThanOrEqual(0.5);
    expect(new Set(delays).size).toBeGreaterThan(1);
  });

  test("reduced motion: tiles are simply there, and hovering moves nothing", async ({ page }) => {
    test.skip(!isReduced(), "reduced-motion project only");
    await page.goto("/");
    const tile = page.locator(".bento > .tile").nth(1);
    await tile.scrollIntoViewIfNeeded();
    expect(await tile.evaluate((t) => getComputedStyle(t).opacity)).toBe("1");
    await tile.hover();
    await page.waitForTimeout(400);
    expect(await tile.evaluate((t) => getComputedStyle(t).transform)).toBe("none");
  });

  test("without scripts every tile is visible", async ({ browser, baseURL }) => {
    test.skip(project() !== "desktop-light", "one run");
    const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const p = await ctx.newPage();
    await p.goto("/");
    const ops = await p.locator(".bento > .tile").evaluateAll((ts) => ts.map((t) => getComputedStyle(t).opacity));
    expect(ops).toEqual(Array(6).fill("1"));
    await ctx.close();
  });

  test("the chat has no tick icons and no indexable text", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".bub .ticks")).toHaveCount(0);
    expect((await page.locator(".bub").evaluate((b) => b.textContent ?? "")).trim()).toBe("");
    await expect(page.locator(".bub [data-t]")).toHaveCount(2);
  });
});

test.describe("closing band", () => {
  test("contact cards sit level with the heading block, with matching icons", async ({ page }) => {
    test.skip(isMobile(), "desktop layout");
    await page.goto("/");
    await page.locator(".cta").scrollIntoViewIfNeeded();
    const text = (await page.locator(".cta-in > div").first().boundingBox())!;
    const cards = (await page.locator(".cta-c").boundingBox())!;
    expect(Math.abs(text.y - cards.y)).toBeLessThan(12);
    expect(Math.abs(text.y + text.height - (cards.y + cards.height))).toBeLessThan(12);
    const sizes = await page.locator(".cta-card svg").evaluateAll((ss) => ss.map((s) => `${s.getBoundingClientRect().width}x${s.getBoundingClientRect().height}`));
    expect(sizes).toHaveLength(3);
    expect(new Set(sizes).size).toBe(1);
    const heights = await page.locator(".cta-card").evaluateAll((cs) => cs.map((c) => Math.round(c.getBoundingClientRect().height)));
    expect(new Set(heights).size).toBe(1);
  });

  test("the decorative circles draw no box around themselves", async ({ page }) => {
    await page.goto("/");
    const shadow = await page.locator(".cta svg[aria-hidden]").first().evaluate((s) => getComputedStyle(s).boxShadow);
    expect(shadow.replace(/rgba\(0, 0, 0, 0\) 0px 0px 0px 0px,?\s*/g, "").trim()).toMatch(/^(none)?$/);
  });
});

test.describe("planner: sending", () => {
  const fill = async (page: Page) => {
    await page.goto("/contact");
    await page.getByLabel("Website", { exact: true }).check({ force: true });
    await page.getByLabel("Email", { exact: true }).fill("owner@example.com");
  };

  test("there is no Copy brief button; the lede doesn't point at a side of the page", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByRole("button", { name: /copy/i })).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText("on the right");
  });

  test("fields lock while the brief is sending", async ({ page }) => {
    let release: () => void = () => {};
    await page.route("**/formspree.io/**", async (route) => {
      await new Promise<void>((r) => (release = r));
      await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
    });
    await fill(page);
    await page.getByRole("button", { name: "Send details" }).click();
    await expect(page.getByLabel("Email", { exact: true })).toBeDisabled();
    await expect(page.getByLabel("Website", { exact: true })).toBeDisabled();
    release();
    await expect(page.locator(".plan-g .hint")).toContainText("We got your brief");
    await expect(page.getByLabel("Email", { exact: true })).toBeEnabled();
  });

  test("a send that never answers fails after 15 seconds and unlocks", async ({ page }) => {
    await page.clock.install();
    await page.route("**/formspree.io/**", () => {
      /* never answers */
    });
    await fill(page);
    await page.getByRole("button", { name: "Send details" }).click();
    await expect(page.getByLabel("Email", { exact: true })).toBeDisabled();
    await page.clock.runFor(14_000);
    await expect(page.locator(".plan-g .hint")).not.toContainText("Could not send");
    await page.clock.runFor(1_500);
    await expect(page.locator(".plan-g .hint")).toContainText("Could not send");
    await expect(page.getByLabel("Email", { exact: true })).toBeEnabled();
  });

  test("the brief carries an empty spam trap field", async ({ page }) => {
    let body: Record<string, string> | null = null;
    await page.route("**/formspree.io/**", async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
    });
    await fill(page);
    await page.getByRole("button", { name: "Send details" }).click();
    await expect(page.locator(".plan-g .hint")).toContainText("We got your brief");
    expect(body).not.toBeNull();
    expect(body!._gotcha).toBe("");
    // The trap is out of reach: not focusable, not announced.
    const trap = page.locator('input[name="_gotcha"]');
    await expect(trap).toHaveAttribute("tabindex", "-1");
    await expect(trap).not.toBeVisible();
  });
});

test.describe("services mega menu motion", () => {
  const secs = (v: string) => v.split(",").map((x) => parseFloat(x));

  test("opens in about a quarter second with columns arriving 40ms apart, and closes faster", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "desktop with motion only");
    await page.goto("/");
    const mega = page.locator("#mega");
    const closed = await mega.evaluate((m) => getComputedStyle(m).transitionDuration);
    expect(Math.max(...secs(closed))).toBeLessThanOrEqual(0.16);
    await page.getByRole("button", { name: "Services", exact: true }).click();
    await expect(mega).toHaveClass(/\bopen\b/);
    const open = secs(await mega.evaluate((m) => getComputedStyle(m).transitionDuration));
    expect(Math.max(...open)).toBeGreaterThanOrEqual(0.24);
    expect(Math.max(...open)).toBeLessThanOrEqual(0.3);
    // The three link columns follow 40ms apart; the dark card arrives with the panel itself
    // (no fade of its own, which washed it grey over the white panel).
    const delays = await mega.evaluate((m) =>
      Array.from(m.querySelectorAll(":scope > :not(.mega-feat)")).map((c) => parseFloat(getComputedStyle(c).transitionDelay)),
    );
    expect(delays).toEqual([0, 0.04, 0.08]);
    const feat = await mega.locator(".mega-feat").evaluate((f) => ({
      dur: getComputedStyle(f).transitionDuration,
      op: getComputedStyle(f).opacity,
    }));
    expect(feat).toEqual({ dur: "0s", op: "1" });
    // Fully open: the panel at rest, every column shown.
    await page.waitForTimeout(500);
    expect(await mega.evaluate((m) => getComputedStyle(m).opacity)).toBe("1");
    const ops = await mega.evaluate((m) => Array.from(m.children).map((c) => getComputedStyle(c).opacity));
    expect(ops).toEqual(["1", "1", "1", "1"]);
  });

  test("hovering a menu item tints it and moves nothing", async ({ page }) => {
    test.skip(isMobile(), "desktop only");
    await page.goto("/");
    await page.getByRole("button", { name: "Services", exact: true }).click();
    const item = page.locator("#mega a.mi").first();
    await page.waitForTimeout(400);
    const before = (await item.boundingBox())!;
    await item.hover();
    await page.waitForTimeout(300);
    const after = (await item.boundingBox())!;
    expect(after.x).toBe(before.x);
    expect(after.y).toBe(before.y);
    expect(await item.evaluate((a) => getComputedStyle(a).transform)).toBe("none");
  });
});

test.describe("Ahmedabad only where it matters", () => {
  const SLUGS = [
    "website-development",
    "nextjs-development",
    "mobile-app-development",
    "react-native-flutter-apps",
    "wordpress-development",
    "ecommerce-development",
    "seo",
    "digital-marketing",
    "cms-development",
    "website-maintenance",
  ];
  const count = (page: Page) =>
    page.evaluate(() => (document.body.innerText.match(/ahmedabad/gi) ?? []).length);

  test("home: the headline, the address and at most one more", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "text check, once");
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Ahmedabad");
    expect(await count(page)).toBeLessThanOrEqual(3);
  });

  test("service pages: only the address; the Google title keeps the city", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "text check, once");
    const cities: string[] = [];
    for (const slug of SLUGS) {
      await page.goto(`/services/${slug}`);
      expect(await count(page), slug).toBeLessThanOrEqual(1);
      if (/ahmedabad/i.test(await page.title())) cities.push(slug);
    }
    // The six pages that ranked for "<service> in Ahmedabad" keep it in their title.
    expect(cities).toEqual(
      expect.arrayContaining([
        "website-development",
        "mobile-app-development",
        "wordpress-development",
        "ecommerce-development",
        "seo",
        "digital-marketing",
      ]),
    );
  });
});

test.describe("looping demos", () => {
  const setHidden = (page: Page, hidden: boolean) =>
    page.evaluate((h) => {
      Object.defineProperty(document, "visibilityState", { value: h ? "hidden" : "visible", configurable: true });
      Object.defineProperty(document, "hidden", { value: h, configurable: true });
      document.dispatchEvent(new Event("visibilitychange"));
    }, hidden);

  test("a hidden tab stops the loop; coming back restarts it", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    await page.goto("/");
    const chat = page.locator(".bento .loop");
    await expect
      .poll(async () => {
        await chat.scrollIntoViewIfNeeded();
        return chat.getAttribute("class");
      })
      .toMatch(/\bplay\b/);
    // Each check scrolls it back in: the pinned section above can still be growing.
    const classWhenInView = async () => {
      await chat.scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
      return chat.getAttribute("class");
    };
    await setHidden(page, true);
    await expect.poll(classWhenInView).not.toMatch(/\bplay\b/);
    // Still stopped while hidden, even on screen.
    expect(await classWhenInView()).not.toMatch(/\bplay\b/);
    await setHidden(page, false);
    await expect.poll(classWhenInView).toMatch(/\bplay\b/);
  });

  test("every Pause button on the home page has its own name", async ({ page }) => {
    test.skip(isReduced(), "no Pause buttons under reduced motion");
    await page.goto("/");
    const names = await page
      .getByRole("button", { name: /^(Pause|Play) / })
      .evaluateAll((bs) => bs.map((b) => b.getAttribute("aria-label") ?? b.textContent?.trim() ?? ""));
    expect(names.length).toBeGreaterThan(1);
    expect(new Set(names).size).toBe(names.length);
    expect(names).toEqual(expect.arrayContaining(["Pause code demo", "Pause chat demo"]));
  });
});

test.describe("process deck handoff (motion math)", () => {
  test("the lifting card keeps covering the next one until its words are gone", async () => {
    test.skip(project() !== "desktop-light", "pure math, once");
    for (let t = 0; t <= 1.0001; t += 0.05) {
      const s = cardStyle(-t); // the card on top, lifting away
      // Its words fade first: gone by 35% of the step.
      if (t >= 0.35) expect(s.words, `words at ${t}`).toBe(0);
      // The card itself stays solid (so nothing shows through it) while any words remain…
      if (s.words > 0) expect(s.opacity, `opacity at ${t}`).toBe(1);
      // …and only fades once it has lifted clear, in the last 30%.
      if (t <= 0.7) expect(s.opacity).toBe(1);
    }
    expect(cardStyle(-1).opacity).toBe(0);
    // Cards waiting in the pile keep their words; the dim veil does the work.
    expect(cardStyle(0).words).toBe(1);
    expect(cardStyle(1).words).toBe(1);
    expect(cardStyle(1).dim).toBeGreaterThan(cardStyle(0.5).dim);
  });

  test("the step list moves with the card: dot, label and line arrive together", async () => {
    test.skip(project() !== "desktop-light", "pure math, once");
    const n = 5;
    // At rest on a card, the line ends exactly at its dot.
    for (let i = 0; i <= n; i++) {
      const s = progressState(i, n);
      expect(s.active).toBe(i);
      expect(s.dotsOn).toBe(i + 1);
      expect(s.fill).toBeCloseTo(i / n, 5);
    }
    // Halfway through a handoff the next step is current, its dot is lit and the line has reached it.
    const mid = progressState(2.5, n);
    expect(mid.active).toBe(3);
    expect(mid.dotsOn).toBe(4);
    expect(mid.fill).toBeCloseTo(3 / n, 5);
    // Just before halfway nothing has switched yet, and the line is on its way.
    const before = progressState(2.45, n);
    expect(before.active).toBe(2);
    expect(before.dotsOn).toBe(3);
    expect(before.fill).toBeGreaterThan(2 / n);
    expect(before.fill).toBeLessThan(3 / n);
  });
});

test.describe("robustness", () => {
  test("with scripts working, the head script runs cleanly and html.js stays on past the failsafe", async ({ page }) => {
    test.skip(project() !== "desktop-light", "once");
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.classList.contains("js"))).toBe(true);
    await page.waitForTimeout(4600);
    expect(await page.evaluate(() => document.documentElement.classList.contains("js"))).toBe(true);
    expect(errors).toEqual([]);
  });

  test("if the CMS demo's code fails to download, the page stays and shows the still", async ({ page }) => {
    test.skip(isMobile() || project() !== "desktop-light", "once");
    await page.goto("/");
    // Anything the page asks for from now on fails, as on a connection that drops.
    await page.route("**/_next/static/chunks/**", (r) => r.abort());
    await page.locator("#services-tabs").scrollIntoViewIfNeeded();
    await page.getByRole("tab", { name: "Manage" }).click();
    await page.waitForTimeout(2500);
    await expect(page.getByText("This page couldn't load")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("#p-manage .cms-poster")).toBeVisible();
  });

  test("if the site's scripts never run, nothing stays hidden", async ({ page }) => {
    test.skip(project() !== "desktop-light", "once");
    await page.route("**/_next/static/chunks/**", (r) => r.abort());
    await page.goto("/");
    await page.waitForTimeout(4600);
    const tiles = await page.locator(".bento > li").evaluateAll((ts) => ts.map((t) => getComputedStyle(t).opacity));
    expect(tiles.length).toBeGreaterThan(0);
    expect(tiles.every((o) => o === "1")).toBe(true);
    const cards = await page.locator(".deck-c").evaluateAll((cs) => cs.map((c) => getComputedStyle(c).opacity));
    expect(cards).toEqual(Array(6).fill("1"));
    const counters = await page
      .locator("[data-cu]")
      .evaluateAll((cs) => cs.map((c) => getComputedStyle(c, "::after").visibility));
    expect(counters.every((v) => v === "visible")).toBe(true);
    await page.goto("/services/website-maintenance");
    await page.waitForTimeout(4600);
    await expect(page.locator(".cms-poster").first()).toBeVisible();
  });

  test("a phone on its side gets the process as a plain list, every card readable", async ({ page }) => {
    test.skip(project() !== "desktop-light", "once, at a landscape phone size");
    await page.setViewportSize({ width: 740, height: 340 });
    await page.goto("/");
    await page.locator("#h-proc").scrollIntoViewIfNeeded();
    const pos = await page.locator(".deck-c").evaluateAll((cs) => cs.map((c) => getComputedStyle(c).position));
    expect(pos).toEqual(Array(6).fill("static"));
  });

  test("a paused code demo keeps its frame after scrolling away and back", async ({ page }) => {
    test.skip(isReduced() || isMobile(), "motion, desktop");
    await page.goto("/");
    const build = page.locator("#p-build");
    const c2a = build.locator(".c2a");
    await c2a.scrollIntoViewIfNeeded();
    await expect(c2a).toHaveClass(/\bplay\b/, { timeout: 10_000 });
    await page.waitForTimeout(1200);
    await build.getByRole("button", { name: "Pause code demo" }).click();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);
    await c2a.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await expect(c2a).toHaveClass(/\bplay\b/);
    await expect(c2a).toHaveClass(/\bpaused\b/);
    await expect(build.getByRole("button", { name: "Play code demo" })).toBeVisible();
  });
});

test.describe("icons on dark grounds", () => {
  // Thin light strokes on a dark ground lose their soft edges (browsers blend in sRGB), so
  // curves look broken. On dark grounds every outline icon is drawn at least 1.7px wide.
  const DARK = ".dark-band, .foot, .mock, .t-hub, .mega-feat, .ink-card";
  const strokes = (page: Page, scope: string) =>
    page.evaluate((scope) => {
      const out: { cls: string; px: number }[] = [];
      document.querySelectorAll<SVGSVGElement>(scope).forEach((svg) => {
        if (svg.closest(".cd-art")) return; // the CMS demo is an illustration with its own scale
        const cs = getComputedStyle(svg);
        const w = parseFloat(cs.width);
        if (!w || cs.display === "none") return;
        const shape = svg.querySelector("path, circle, line, rect, polyline, polygon, ellipse");
        if (!shape) return;
        const ss = getComputedStyle(shape);
        const content = w - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        const sw = parseFloat(ss.strokeWidth);
        const px = ss.vectorEffect === "non-scaling-stroke" ? sw : (sw * content) / 24;
        out.push({ cls: (svg.getAttribute("class") ?? "").replace("lucide ", ""), px: +px.toFixed(2) });
      });
      return out;
    }, scope);

  test("dark mode: every outline icon is drawn at least 1.7px wide", async ({ page }) => {
    test.skip(project() !== "desktop-dark" && project() !== "mobile-dark", "dark projects");
    for (const path of ["/", "/contact", "/services/website-development"]) {
      await page.goto(path);
      const thin = (await strokes(page, 'svg.lucide[stroke-width="2"]')).filter((s) => s.px < 1.7);
      expect(thin, path).toEqual([]);
    }
  });

  test("a chosen Dark theme on a light device gets the same icons", async ({ page }) => {
    test.skip(project() !== "desktop-light", "light device, once");
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.goto("/");
    const thin = (await strokes(page, 'svg.lucide[stroke-width="2"]')).filter((s) => s.px < 1.7);
    expect(thin).toEqual([]);
  });

  test("light mode: icons on dark sections are drawn 1.7px+, icons on light grounds are untouched", async ({ page }) => {
    test.skip(project() !== "desktop-light", "light, once");
    await page.goto("/");
    const scope = DARK.split(", ").map((s) => `${s} svg.lucide[stroke-width="2"]`).join(", ");
    const onDark = await strokes(page, scope);
    expect(onDark.length).toBeGreaterThan(5);
    expect(onDark.filter((s) => s.px < 1.7)).toEqual([]);
    // The nav's Services chevron keeps its light-mode weight.
    const chevron = await strokes(page, 'button[aria-controls="mega"] svg.lucide');
    expect(chevron[0].px).toBeLessThan(1.6);
  });

  // The WhatsApp logo is a filled shape whose ring is 1.92 of its 24 units: thin at small sizes.
  // On dark grounds it gets a hairline of its own colour so the ring and tail read as one line.
  const waRing = (page: Page, scope: string) =>
    page.locator(`${scope} svg.wa-glyph`).evaluateAll((ss) =>
      ss.map((s) => {
        const size = parseFloat(getComputedStyle(s).width) - 2 * parseFloat(getComputedStyle(s).paddingLeft);
        const ps = getComputedStyle(s.querySelector("path")!);
        const extra = ps.stroke === "none" ? 0 : parseFloat(ps.strokeWidth);
        // A non-scaling hairline adds screen pixels; otherwise it adds logo units.
        const ring = ps.vectorEffect === "non-scaling-stroke" ? (1.92 * size) / 24 + extra : ((1.92 + extra) * size) / 24;
        return +ring.toFixed(2);
      }),
    );

  test("dark mode: the WhatsApp logo's ring is drawn 1.8px+ in the footer", async ({ page }) => {
    test.skip(project() !== "desktop-dark", "once");
    await page.goto("/");
    const rings = await waRing(page, ".foot");
    expect(rings.length).toBeGreaterThanOrEqual(2);
    for (const r of rings) expect(r).toBeGreaterThanOrEqual(1.8);
  });

  test("the floating WhatsApp button keeps its logo as drawn", async ({ page }) => {
    test.skip(project() !== "desktop-dark", "once");
    await page.goto("/");
    const stroke = await page.locator(".wa-float svg path").evaluate((p) => getComputedStyle(p).stroke);
    expect(stroke).toBe("none");
  });

  // Solidity: of the pixels an icon inks, the share drawn in full colour. Line icons are mostly soft
  // edge at small sizes (they look cut on dark grounds); a solid glyph is mostly full colour.
  test("the contact band's three icons are solid glyphs at 125% display scaling", async ({ browser, baseURL }) => {
    test.skip(project() !== "desktop-dark", "once");
    const ctx = await browser.newContext({ colorScheme: "dark", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.25 });
    const page = await ctx.newPage();
    await page.goto(baseURL + "/");
    const icons = page.locator(".cta-card svg");
    await icons.first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const lab = await ctx.newPage();
    const out: number[] = [];
    for (let i = 0; i < 3; i++) {
      const color = await icons.nth(i).evaluate((s) => getComputedStyle(s).color);
      const b64 = (await icons.nth(i).screenshot()).toString("base64");
      out.push(
        await lab.evaluate(
          async ({ b64, color }) => {
            const img = new Image();
            img.src = "data:image/png;base64," + b64;
            await img.decode();
            const c = document.createElement("canvas");
            [c.width, c.height] = [img.width, img.height];
            const g = c.getContext("2d")!;
            g.drawImage(img, 0, 0);
            const d = g.getImageData(0, 0, c.width, c.height).data;
            const at = (x: number, y: number) => [...d.slice((y * c.width + x) * 4, (y * c.width + x) * 4 + 3)];
            const bg = at(Math.round(c.width * 0.13), Math.round(c.height / 2)); // inside the disc, beside the glyph
            const acc = color.match(/\d+/g)!.map(Number);
            const span = acc.reduce((n, v, k) => n + (v - bg[k]) ** 2, 0);
            let inked = 0;
            let full = 0;
            for (let y = 0; y < c.height; y++)
              for (let x = 0; x < c.width; x++) {
                const p = at(x, y);
                const t = p.reduce((n, v, k) => n + (v - bg[k]) * (acc[k] - bg[k]), 0) / span;
                if (t >= 0.15) inked++;
                if (t >= 0.85) full++;
              }
            return +(full / inked).toFixed(2);
          },
          { b64, color },
        ),
      );
    }
    await ctx.close();
    for (const v of out) expect(v, `solidity ${out.join(", ")}`).toBeGreaterThanOrEqual(0.6);
  });

  test("the contact cards' icons are a size that reads: a 20px glyph in a 40px disc", async ({ page }) => {
    test.skip(project() !== "desktop-dark", "once");
    await page.goto("/");
    const glyphs = await page.locator(".cta-card svg").evaluateAll((ss) =>
      ss.map((s) => {
        const cs = getComputedStyle(s);
        return { box: parseFloat(cs.width), glyph: parseFloat(cs.width) - 2 * parseFloat(cs.paddingLeft) };
      }),
    );
    expect(glyphs).toHaveLength(3);
    for (const g of glyphs) expect(g).toEqual({ box: 40, glyph: 20 });
  });
});

test.describe("round 4 feedback", () => {
  test("the Agreed badge lands like a stamp when it comes into view", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    await page.goto("/");
    const badge = page.locator(".bento .doc b");
    await expect
      .poll(async () => {
        await badge.scrollIntoViewIfNeeded();
        return badge.evaluate((e) => getComputedStyle(e).animationName);
      })
      .toBe("stamp");
    await expect.poll(() => badge.evaluate((e) => getComputedStyle(e).opacity)).toBe("1");
  });

  test("reduced motion: the Agreed badge is simply there", async ({ page }) => {
    test.skip(!isReduced(), "reduced only");
    await page.goto("/");
    expect(await page.locator(".bento .doc b").evaluate((e) => getComputedStyle(e).opacity)).toBe("1");
  });

  test("steps are an equal grid with no bento and no border light, on every page", async ({ page }) => {
    for (const path of ["/services", "/services/seo", "/services/wordpress-development", "/hire-developers"]) {
      await page.goto(path);
      const cards = page.locator(".steps-grid .card-s");
      const w = await cards.evaluateAll((cs) => cs.map((c) => Math.round(c.getBoundingClientRect().width)));
      expect(Math.max(...w) - Math.min(...w), path).toBeLessThanOrEqual(1);
      await expect(page.locator(".steps-grid .glow")).toHaveCount(0);
      expect(await cards.first().evaluate((e) => getComputedStyle(e, "::before").content), path).toBe("none");
    }
  });

  test("only the technology tiles on /services have the border light", async ({ page }) => {
    await page.goto("/services");
    await expect(page.locator(".tile > .glow")).toHaveCount(6);
    for (const path of ["/", "/aboutus", "/contact", "/hire-developers", "/services/website-development"]) {
      await page.goto(path);
      await expect(page.locator(".glow"), path).toHaveCount(0);
    }
  });

  test("the border light is one thin line that loops while hovered and fades out after", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "desktop pointer with motion only");
    await page.goto("/services");
    const tile = page.locator(".tile:has(.glow)").nth(1);
    const look = () =>
      tile.locator(".glow").evaluate((g) => {
        const c = getComputedStyle(g.querySelector("i")!);
        const G = getComputedStyle(g);
        return { opacity: G.opacity, line: G.paddingTop, mask: G.maskComposite, n: c.animationIterationCount, state: c.animationPlayState, at: c.offsetDistance };
      });
    await tile.scrollIntoViewIfNeeded();
    await page.mouse.move(2, 2);
    await expect.poll(async () => (await look()).opacity).toBe("0");
    await tile.hover();
    await expect.poll(async () => (await look()).opacity).toBe("1");
    // One light, masked to a 1.5px line: nothing shows inside the tile.
    await expect(tile.locator(".glow i")).toHaveCount(1);
    const a = await look();
    expect(a).toMatchObject({ line: "1.5px", n: "infinite", state: "running" });
    expect(a.mask).toContain("exclude");
    await page.waitForTimeout(300);
    expect((await look()).at).not.toBe(a.at);
    await page.mouse.move(2, 2);
    await expect.poll(async () => (await look()).opacity).toBe("0");
  });

  test("a technology tile's only hover effect is the border light; its chips still lift", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "desktop pointer with motion only");
    await page.goto("/services");
    const tile = page.locator(".tile:has(.glow)").nth(1);
    const chip = tile.locator(".chips li").nth(1);
    const look = (l: typeof tile) =>
      l.evaluate((e) => {
        const c = getComputedStyle(e);
        return { transform: c.transform, shadow: c.boxShadow, border: c.borderColor };
      });
    await tile.scrollIntoViewIfNeeded();
    await page.mouse.move(2, 2);
    await page.waitForTimeout(500);
    const tileRest = await look(tile);
    const chipRest = await look(chip);
    await chip.hover();
    await expect.poll(() => tile.locator(".glow").evaluate((g) => getComputedStyle(g).opacity)).toBe("1");
    expect(await look(tile)).toEqual(tileRest);
    await expect.poll(async () => (await look(chip)).transform).toBe("matrix(1, 0, 0, 1, 0, -2)");
    expect((await look(chip)).border).not.toBe(chipRest.border);
  });

  test("technology logos are never trimmed by their plate, and stay centred on their label", async ({ page }) => {
    for (const [path, sel] of [["/", ".marq-t li"], ["/services", ".chips li"]] as const) {
      await page.goto(path);
      const bad = await page.locator(sel).evaluateAll((lis) =>
        lis.flatMap((li) => {
          const img = li.querySelector("img")!;
          const c = getComputedStyle(img);
          // An image is clipped to the inner curve of its border radius: any radius beyond the padding cuts its corners.
          const cut = parseFloat(c.borderTopLeftRadius) - parseFloat(c.paddingTop);
          const a = img.getBoundingClientRect();
          const b = li.getBoundingClientRect();
          const off = Math.abs(a.top + a.height / 2 - (b.top + b.height / 2));
          const ok = c.borderTopLeftRadius.endsWith("px") && cut <= 0 && off <= 0.6;
          return ok ? [] : [`${li.textContent}: radius ${c.borderTopLeftRadius}, padding ${c.paddingTop}, off ${off}`];
        }),
      );
      expect(bad, path).toEqual([]);
    }
  });

  test("the code demo keeps looping while the mouse rests on it", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "desktop pointer with motion only");
    await page.clock.install();
    await page.goto("/");
    const c2a = page.locator("#p-build .c2a");
    await c2a.scrollIntoViewIfNeeded();
    await expect(c2a).toHaveClass(/\bplay\b/, { timeout: 10_000 });
    await c2a.locator(".code").hover();
    await page.waitForTimeout(200);
    expect(await c2a.locator(".code .ln").first().evaluate((e) => getComputedStyle(e).animationPlayState)).not.toContain("paused");
    // Past the end of a cycle it fades and starts again, still hovered.
    await page.clock.fastForward(30_000);
    await expect.poll(() => c2a.getAttribute("class"), { intervals: [40] }).toMatch(/\bout\b/);
    await expect(c2a).toHaveClass(/\bplay\b/);
    await expect(c2a).not.toHaveClass(/\bout\b/);
  });

  test("the demo phone has an iPhone status bar, a floating tab bar and fits its panel", async ({ page }) => {
    await page.goto("/");
    await page.locator("#p-build .appph").scrollIntoViewIfNeeded();
    const m = await page.locator("#p-build").evaluate((root) => {
      const r = (s: string) => root.querySelector(s)!.getBoundingClientRect();
      const [mock, phone, screen, island, time, sig, home] = [".mock", ".appph", ".appsc", ".isl", ".tm", ".sig", ".hm"].map(r);
      const mid = (b: DOMRect) => b.top + b.height / 2;
      return {
        fits: phone.top >= mock.top && phone.bottom <= mock.bottom,
        islandCentred: Math.abs(island.left + island.width / 2 - (screen.left + screen.width / 2)) < 1,
        level: Math.max(Math.abs(mid(time) - mid(island)), Math.abs(mid(sig) - mid(island))) < 1.5,
        clear: time.right < island.left && sig.left > island.right,
        homeInside: home.bottom < screen.bottom,
        cards: [...root.querySelectorAll(".appsc .it")].every((c) => c.scrollWidth <= c.clientWidth + 1),
      };
    });
    expect(m).toEqual({ fits: true, islandCentred: true, level: true, clear: true, homeInside: true, cards: true });
    await expect(page.locator("#p-build .sig svg")).toHaveCount(3);
    await expect(page.locator("#p-build .bar svg")).toHaveCount(3);
  });
});
