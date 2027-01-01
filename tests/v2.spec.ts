import { expect, test, type Page } from "@playwright/test";
import { SERVICES } from "../src/data/services";

const SITE_URL = "https://zentrictechnologies.in";

const ROUTES: { path: string; title: string }[] = [
  { path: "/", title: "Website & App Development Company in Ahmedabad | Zentric" },
  { path: "/services", title: "Web, App, SEO & Digital Marketing Services | Zentric" },
  ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, title: `${s.metaTitle} | Zentric` })),
  { path: "/hire-developers", title: "Hire Web & App Developers in India | Zentric" },
  { path: "/aboutus", title: "About Us – Web & App Developers in Ahmedabad | Zentric" },
  { path: "/contact", title: "Contact Us – Get a Free Website Quote | Zentric" },
  { path: "/blog", title: "Blog: Websites, Apps & SEO Guides | Zentric" },
  { path: "/blog/website-cost-in-india", title: "Website Cost in India: A Simple Guide | Zentric" },
];

const project = () => test.info().project.name;
const isMobile = () => project().startsWith("mobile");
const isReduced = () => project().endsWith("reduced");

/** Elements whose right edge passes the viewport and are not clipped by an ancestor inside it. */
async function overflowingElements(page: Page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out: string[] = [];
    for (const el of Array.from(document.body.querySelectorAll<HTMLElement>("*"))) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || r.right <= vw + 1) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.position === "fixed") continue;
      // Clipped on purpose by an ancestor that itself fits (marquee, swipe row, wordmark)?
      let clipped = false;
      for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        const s = getComputedStyle(a);
        if (s.overflowX !== "visible" && a.getBoundingClientRect().right <= vw + 1) {
          clipped = true;
          break;
        }
      }
      if (!clipped) out.push(`${el.tagName.toLowerCase()}.${el.className} right=${Math.round(r.right)}`);
    }
    return out.slice(0, 10);
  });
}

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

test.describe("routes and SEO", () => {
  for (const r of ROUTES) {
    test(`${r.path}: status, h1, title, canonical, JSON-LD`, async ({ page }) => {
      const res = await page.goto(r.path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1:visible")).toHaveCount(1);
      await expect(page).toHaveTitle(r.title);
      expect(r.title.length).toBeLessThanOrEqual(60);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical?.startsWith(SITE_URL)).toBe(true);
      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(blocks.length).toBeGreaterThan(0);
      for (const b of blocks) expect(() => JSON.parse(b)).not.toThrow();
    });
  }

  test("every external link opens in a new tab", async ({ page }) => {
    for (const r of ROUTES.filter((x) => !x.path.startsWith("/services/")).concat(ROUTES[2])) {
      await page.goto(r.path);
      const bad = await page.$$eval("a[href^='http']", (links) =>
        links
          .filter((a) => !a.getAttribute("href")!.startsWith(location.origin) && a.getAttribute("target") !== "_blank")
          .map((a) => a.getAttribute("href")),
      );
      expect(bad, r.path).toEqual([]);
    }
  });
});

test.describe("layout", () => {
  test("no horizontal overflow at 360px", async ({ page }) => {
    test.skip(!isMobile(), "mobile only");
    for (const r of ROUTES) {
      await page.goto(r.path);
      await page.waitForTimeout(150);
      expect(await overflowingElements(page), r.path).toEqual([]);
      // Mobile browsers zoom out to fit any overflow, so the layout viewport must stay at 360.
      expect(await page.evaluate(() => [window.innerWidth, document.documentElement.scrollWidth]), r.path).toEqual([360, 360]);
    }
  });
});

test.describe("navigation", () => {
  test("desktop: Services opens the mega menu, also right after hovering; Escape closes", async ({ page }) => {
    test.skip(isMobile(), "desktop only");
    await page.goto("/");
    const btn = page.getByRole("button", { name: "Services", exact: true });
    const mega = page.locator("#mega");
    await btn.hover();
    await btn.click();
    await expect(mega).toHaveClass(/open/);
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(mega).not.toHaveClass(/open/);
    await expect(btn).toBeFocused();
    // Plain click (no hover first) toggles it open as well.
    await page.mouse.move(0, 600);
    await btn.click();
    await expect(mega).toHaveClass(/open/);
    // However long the pointer rested first, a second click closes it.
    await page.waitForTimeout(700);
    await btn.click();
    await expect(mega).not.toHaveClass(/open/);
  });

  test("mobile: menu opens below the header; tapping the current page closes it", async ({ page }) => {
    test.skip(!isMobile(), "mobile only");
    await page.goto("/aboutus");
    const burger = page.getByRole("button", { name: "Open menu" });
    await burger.tap();
    const panel = page.locator("#mob");
    await expect(panel).toHaveClass(/open/);
    const headerBottom = await page.locator("header.nav").evaluate((h) => h.getBoundingClientRect().bottom);
    const panelTop = await panel.evaluate((p) => p.getBoundingClientRect().top);
    expect(Math.abs(panelTop - headerBottom)).toBeLessThanOrEqual(2);
    await panel.getByRole("link", { name: "About", exact: true }).tap();
    await expect(panel).not.toHaveClass(/open/);
    await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  });
});

test.describe("home interactions", () => {
  test("tabs: Grow shows its panel; ArrowRight from Build selects Manage", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("tab", { name: "Grow" }).click();
    await expect(page.locator("#p-grow")).toBeVisible();
    await expect(page.locator("#p-build")).toBeHidden();
    await page.getByRole("tab", { name: "Build" }).click();
    await page.getByRole("tab", { name: "Build" }).press("ArrowRight");
    await expect(page.getByRole("tab", { name: "Manage" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tab", { name: "Manage" })).toBeFocused();
    await expect(page.locator("#p-manage")).toBeVisible();
  });

  test("planner: send is disabled until a need is picked, then carries the brief", async ({ page }) => {
    await page.goto("/contact");
    const send = page.getByRole("link", { name: "Send brief on WhatsApp" });
    await expect(send).toHaveAttribute("aria-disabled", "true");
    await page.getByLabel("Website", { exact: true }).check({ force: true });
    await expect(send).toHaveAttribute("aria-disabled", "false");
    const href = (await send.getAttribute("href"))!;
    expect(href.startsWith("https://wa.me/919925990550?text=")).toBe(true);
    const text = decodeURIComponent(href.split("text=")[1]);
    expect(text).toContain("Needs: Website");
    expect(text.startsWith("Hi Zentric Technologies, here is my project brief.")).toBe(true);
  });
});

test.describe("motion", () => {
  test("reduced motion: build stage is finished at once; process does not pin", async ({ page }) => {
    test.skip(!isReduced(), "reduced-motion project only");
    await page.goto("/");
    const stage = page.locator(".stage").first();
    await expect(stage).toHaveClass(/lv/, { timeout: 1000 });
    await expect(page.locator(".toast.in").first()).toBeAttached({ timeout: 1000 });
    await page.locator("#h-proc").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await expect(page.locator(".proc")).not.toHaveClass(/gsap/);
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
  });

  test("desktop with motion: process pins and lights up a step", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "desktop with motion only");
    await page.goto("/");
    await expect(page.locator(".proc")).toHaveClass(/gsap/, { timeout: 10_000 });
    await expect(page.locator(".pin-spacer")).toHaveCount(1);
  });
});

test.describe("hero loop", () => {
  test("rebuilds as the store after the hold; Pause stops the loop, Play resumes it", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    await page.clock.install();
    await page.goto("/");
    const stage = page.locator(".hero .stage");
    await expect(stage).toHaveAttribute("data-variant", "site");
    // It only runs while on screen (on phones it starts below the fold).
    await stage.scrollIntoViewIfNeeded();
    await expect(stage).toHaveClass(/go/, { timeout: 15_000 });
    await page.clock.runFor(15500);
    await expect(stage).toHaveAttribute("data-variant", "store");
    // The code mock and chat tile have their own Pause buttons; use the hero's.
    const hero = page.locator(".hero");
    await hero.getByRole("button", { name: "Pause hero animation" }).click();
    await expect(hero.getByRole("button", { name: "Play hero animation" })).toBeVisible();
    await page.clock.runFor(15500);
    await expect(stage).toHaveAttribute("data-variant", "store");
    await hero.getByRole("button", { name: "Play hero animation" }).click();
    await page.clock.runFor(15500);
    await expect(stage).toHaveAttribute("data-variant", "site");
  });

  test("reduced motion: finished frame, no loop and no pause control", async ({ page }) => {
    test.skip(!isReduced(), "reduced-motion project only");
    await page.clock.install();
    await page.goto("/");
    const stage = page.locator(".hero .stage");
    await expect(stage).toHaveClass(/lv/, { timeout: 10_000 });
    await page.clock.runFor(9000);
    await expect(stage).toHaveAttribute("data-variant", "site");
    await expect(page.getByRole("button", { name: /Pause hero|Play hero/ })).toHaveCount(0);
  });
});

test.describe("build tab mock", () => {
  test("code types line by line and the phone cards drop in after it; stops when its tab is hidden", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    await page.goto("/");
    const mock = page.locator("#p-build .c2a");
    // It plays only while on screen; scroll again on each try in case the layout shifts.
    await expect
      .poll(
        async () => {
          await mock.scrollIntoViewIfNeeded();
          return mock.getAttribute("class");
        },
        { timeout: 10_000 },
      )
      .toMatch(/play/);
    const lines = await page.locator("#p-build .code .ln").evaluateAll((ls) =>
      ls.map((l) => ({ name: getComputedStyle(l).animationName, delay: parseFloat(getComputedStyle(l).animationDelay) })),
    );
    const typed = lines.filter((l) => l.name.split(",")[0].trim() === "type");
    expect(typed.length).toBeGreaterThanOrEqual(6);
    for (let i = 1; i < typed.length; i++) expect(typed[i].delay).toBeGreaterThan(typed[i - 1].delay);
    const cards = await page
      .locator("#p-build .appsc .it")
      .evaluateAll((cs) => cs.map((c) => parseFloat(getComputedStyle(c).animationDelay)));
    expect(cards).toHaveLength(3);
    expect(Math.min(...cards)).toBeGreaterThan(typed[typed.length - 1].delay);
    await page.getByRole("tab", { name: "Manage" }).click();
    await expect(mock).not.toHaveClass(/play/);
  });

  test("reduced motion: code and phone are shown complete", async ({ page }) => {
    test.skip(!isReduced(), "reduced-motion project only");
    await page.goto("/");
    const widths = await page.locator("#p-build .code .ln").evaluateAll((ls) => ls.map((l) => l.getBoundingClientRect().width));
    expect(widths.filter((w) => w > 20).length).toBeGreaterThanOrEqual(6);
    const op = await page.locator("#p-build .appsc .it").evaluateAll((cs) => cs.map((c) => getComputedStyle(c).opacity));
    expect(op).toEqual(["1", "1", "1"]);
  });
});

test("tech ticker: one loop takes 64s", async ({ page }) => {
  test.skip(isReduced(), "motion only");
  await page.goto("/");
  expect(await page.locator(".marq-t").evaluate((e) => getComputedStyle(e).animationDuration)).toBe("64s");
});

test.describe("bento chat tile", () => {
  test("plays as a live exchange: sent, typing, reply", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    await page.goto("/");
    const bub = page.locator(".bub");
    await expect(bub.locator(".typing")).toHaveCount(1);
    const anim = (sel: string) => bub.locator(sel).evaluate((e) => getComputedStyle(e).animationName);
    // It plays only while on screen. Scroll again on each try: the pinned
    // process section above adds height once it sets up.
    await expect
      .poll(async () => {
        await bub.scrollIntoViewIfNeeded();
        return [await anim(".msg.me"), await anim(".typing"), await anim(".msg.them")].join(" ");
      })
      .toBe("chat-me chat-typing chat-them");
  });

  test("reduced motion: both messages shown, no typing dots", async ({ page }) => {
    test.skip(!isReduced(), "reduced-motion project only");
    await page.goto("/");
    const bub = page.locator(".bub");
    const op = (sel: string) => bub.locator(sel).evaluate((e) => getComputedStyle(e).opacity);
    expect(await op(".msg.me")).toBe("1");
    expect(await op(".msg.them")).toBe("1");
    expect(await op(".typing")).toBe("0");
  });
});

test("service page: feature and step cards respond to hover", async ({ page }) => {
  test.skip(isMobile() || isReduced(), "desktop pointer with motion only");
  await page.goto("/services/website-development");
  for (const sel of [".grid-f .tile", ".steps-grid .card-s"]) {
    const card = page.locator(sel).first();
    await card.scrollIntoViewIfNeeded();
    const before = await card.evaluate((e) => getComputedStyle(e).borderColor);
    await card.hover();
    await page.waitForTimeout(500);
    const after = await card.evaluate((e) => {
      const c = getComputedStyle(e);
      return { transform: c.transform, shadow: c.boxShadow, border: c.borderColor };
    });
    expect(after.transform, sel).not.toBe("none");
    expect(after.shadow, sel).not.toBe("none");
    expect(after.border, sel).not.toBe(before);
  }
});

test("footer: trimmed link lists, icons on contact and social links, full wordmark", async ({ page }) => {
  await page.goto("/services/website-development");
  const foot = page.locator("footer.foot");
  const svc = await foot.locator('nav[aria-label="Services"] a').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  expect(svc).toEqual([
    "/services/website-development",
    "/services/mobile-app-development",
    "/services/ecommerce-development",
    "/services/seo",
    "/services/digital-marketing",
    "/services",
  ]);
  const company = await foot.locator('nav[aria-label="Company"] a').allTextContents();
  expect(company.map((t) => t.trim())).toEqual(["About us", "Hire developers", "Blog", "Contact"]);
  const contact = foot.locator(".foot-contact a");
  expect(await contact.count()).toBeGreaterThanOrEqual(3);
  for (const a of await contact.all()) await expect(a.locator("svg")).toHaveCount(1);
  for (const name of ["LinkedIn", "Instagram", "X", "WhatsApp"]) {
    const link = foot.locator(".foot-social").getByRole("link", { name, exact: true });
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link.locator("svg")).toHaveCount(1);
  }
  await expect(foot.locator(".foot-big")).toHaveAttribute("data-t", "Zentric Technologies");
});

test.describe("planner: send details", () => {
  test("needs a service and an email or phone, then posts the brief", async ({ page }) => {
    let body: Record<string, string> | null = null;
    await page.route("**/formspree.io/**", async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
    });
    await page.goto("/contact");
    const send = page.getByRole("button", { name: "Send details" });
    await expect(send).toHaveAttribute("aria-disabled", "true");
    await page.getByLabel("Website", { exact: true }).check({ force: true });
    await expect(send).toHaveAttribute("aria-disabled", "true");
    await page.getByLabel("Phone or WhatsApp number").fill("+91 90000 00000");
    await expect(send).toHaveAttribute("aria-disabled", "false");
    await send.click();
    await expect(page.locator(".plan-g .hint")).toHaveText("Thanks. We got your brief and will reply within 24 hours.");
    expect(body).not.toBeNull();
    expect(body!.needs).toBe("Website");
    expect(body!.phone).toBe("+91 90000 00000");
    expect(body!.email).toBeUndefined();
    expect(body!.message).toContain("Needs: Website");
  });

  test("a failed send says so and keeps what was typed", async ({ page }) => {
    await page.route("**/formspree.io/**", (route) => route.fulfill({ status: 500, body: "{}" }));
    await page.goto("/contact");
    await page.getByLabel("SEO", { exact: true }).check({ force: true });
    await page.getByLabel("Email", { exact: true }).fill("owner@example.com");
    await page.getByRole("button", { name: "Send details" }).click();
    await expect(page.locator(".plan-g .hint")).toContainText("Could not send");
    await expect(page.getByLabel("Email", { exact: true })).toHaveValue("owner@example.com");
  });

  test("contact page has no second email form", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByRole("heading", { name: "Prefer email? Send the form" })).toHaveCount(0);
  });
});

test("brand: navbar shows the full Zentric Technologies logo", async ({ page }) => {
  await page.goto("/aboutus");
  const link = page.locator("header .brand");
  await expect(link).toHaveAccessibleName("Zentric Technologies home");
  const logo = link.locator(".brand-logo");
  await expect(logo).toBeVisible();
  const info = await logo.evaluate((e) => {
    const c = getComputedStyle(e);
    const r = e.getBoundingClientRect();
    return { mask: c.maskImage || c.webkitMaskImage, ratio: r.width / r.height };
  });
  expect(info.mask).toContain("zentric-logo.svg");
  expect(info.ratio).toBeGreaterThan(2.5);
});

test.describe("review fixes", () => {
  test("process: loading already scrolled past the section throws nothing", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "desktop with motion only");
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/#h-plan");
    await expect(page.locator(".proc")).toHaveClass(/gsap/, { timeout: 10_000 });
    await page.waitForTimeout(1500);
    expect(errors).toEqual([]);
  });

  test("process: a small scroll moves on to the next card, and back", async ({ page }) => {
    test.skip(isMobile() || isReduced(), "desktop with motion only");
    await page.goto("/");
    await expect(page.locator(".proc")).toHaveClass(/gsap/, { timeout: 10_000 });
    await page.mouse.move(700, 450);
    const { start } = await pinRange(page);
    // wheelTo can stop short or overshoot, so aim inside the pinned range,
    // let it snap, and read the card it settled on.
    await wheelTo(page, start + 200);
    await page.waitForTimeout(1800);
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThanOrEqual(start - 2);
    const k = await page.locator(".deck-c").evaluateAll((cards) => cards.findIndex((c) => c.classList.contains("on")));
    expect(k).toBeGreaterThanOrEqual(0);
    expect(k).toBeLessThan(4);
    // One wheel notch is about a fifth of a card.
    await page.mouse.wheel(0, 120);
    await page.waitForTimeout(2000);
    await expect(page.locator(".deck-c").nth(k + 1)).toHaveClass(/\bon\b/);
    await page.mouse.wheel(0, 120);
    await page.waitForTimeout(2000);
    await expect(page.locator(".deck-c").nth(k + 2)).toHaveClass(/\bon\b/);
    await page.mouse.wheel(0, -120);
    await page.waitForTimeout(2000);
    await expect(page.locator(".deck-c").nth(k + 1)).toHaveClass(/\bon\b/);
  });

  test("planner: an invalid email is flagged on the field and nothing is sent", async ({ page }) => {
    let posts = 0;
    await page.route("**/formspree.io/**", (route) => {
      posts++;
      return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
    });
    await page.goto("/contact");
    await page.getByLabel("SEO", { exact: true }).check({ force: true });
    await page.getByLabel("Phone or WhatsApp number").fill("+91 90000 00000");
    const email = page.getByLabel("Email", { exact: true });
    await email.fill("name@gmail");
    await page.getByRole("button", { name: "Send details" }).click();
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(email).toBeFocused();
    await expect(page.getByText("Check the email address")).toBeVisible();
    expect(posts).toBe(0);
    await email.fill("name@gmail.com");
    await expect(email).not.toHaveAttribute("aria-invalid", "true");
  });

  test("code mock and chat tile each have a pause control", async ({ page }) => {
    test.skip(isReduced(), "motion only");
    await page.goto("/");
    const build = page.locator("#p-build");
    // It plays only while on screen; scroll again on each try in case the layout shifts.
    await expect(async () => {
      await build.locator(".c2a").scrollIntoViewIfNeeded();
      await expect(build.locator(".c2a")).toHaveClass(/play/, { timeout: 500 });
    }).toPass({ timeout: 10_000 });
    await build.getByRole("button", { name: "Pause code demo" }).click();
    await expect(build.getByRole("button", { name: "Play code demo" })).toBeVisible();
    expect(await build.locator(".code .ln").first().evaluate((e) => getComputedStyle(e).animationPlayState)).toContain("paused");
    const chat = page.locator(".bento > li").filter({ has: page.locator(".bub") });
    await chat.scrollIntoViewIfNeeded();
    await chat.getByRole("button", { name: "Pause chat demo" }).click();
    await expect(chat.getByRole("button", { name: "Play chat demo" })).toBeVisible();
    expect(await chat.locator(".msg.me").evaluate((e) => getComputedStyle(e).animationPlayState)).toBe("paused");
  });

  test("logo stays visible in forced-colors (High Contrast) mode", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto("/aboutus");
    const adjust = await page.locator("header .brand-logo").evaluate((e) => getComputedStyle(e).forcedColorAdjust);
    expect(adjust).toBe("none");
  });
});
