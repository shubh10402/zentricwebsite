import { expect, test } from "@playwright/test";

const isMobile = () => test.info().project.name.startsWith("mobile");

test.describe("services page shortcuts", () => {
  test("Build, Manage and Grow match the groups on the page and jump to them", async ({ page }) => {
    await page.goto("/services");
    const links = page.getByRole("navigation", { name: "Jump to a group of services" }).getByRole("link");
    const names = await links.locator("b").allInnerTexts();
    expect(names).toEqual(await page.locator(".group h2").allInnerTexts());
    for (const name of ["Grow", "Build", "Manage"]) {
      await page.goto("/services");
      await page.waitForFunction(() => (window as { __ztReady?: boolean }).__ztReady);
      await links.filter({ hasText: name }).click();
      const heading = page.locator(".group h2", { hasText: name });
      // The group settles right below the top bar, with nothing of the group before it.
      const top = () => page.locator(`#${name.toLowerCase()}`).evaluate((g) => Math.abs(g.getBoundingClientRect().top - 90));
      await expect.poll(top, { timeout: 8000 }).toBeLessThanOrEqual(2);
      await expect(heading).toBeInViewport();
      const bar = await page.locator("header.nav").evaluate((h) => h.getBoundingClientRect().bottom);
      expect(await heading.evaluate((h) => h.getBoundingClientRect().top)).toBeGreaterThan(bar);
      await expect(heading).toBeFocused();
      await expect(page).toHaveURL(new RegExp(`#${name.toLowerCase()}$`));
    }
  });

  test("sits beside the heading on a computer, in one row of three on a phone", async ({ page }) => {
    await page.goto("/services");
    const h1 = (await page.locator("h1").boundingBox())!;
    const boxes = await page.locator(".jump a").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()));
    expect(boxes).toHaveLength(3);
    if (isMobile()) {
      expect(new Set(boxes.map((b) => Math.round(b.top))).size).toBe(1);
      for (const b of boxes) expect(b.height).toBeGreaterThanOrEqual(44);
    } else {
      for (const b of boxes) expect(b.left).toBeGreaterThan(h1.x + h1.width);
      // The heading keeps its three lines.
      expect(h1.height).toBeLessThan(260);
    }
  });

  test("a link with the group in its address opens at that group", async ({ page }) => {
    await page.goto("/services#grow");
    await expect(page.locator(".group h2", { hasText: "Grow" })).toBeInViewport();
  });
});
