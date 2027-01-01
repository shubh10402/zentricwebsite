import { expect, test, type Page } from "@playwright/test";

/* The posts come from tests/fixtures/blog.mjs: build with `npm run build:test`. */

const project = () => test.info().project.name;
const isMobile = () => project().startsWith("mobile");
const once = () => test.skip(project() !== "desktop-light", "content check, once");
const POST = "/blog/website-cost-in-india";

/** Sample pictures don't exist on Sanity's image CDN: answer with one from the site. */
test.beforeEach(async ({ page }) => {
  await page.route("https://cdn.sanity.io/**", (route) =>
    route.fulfill({ path: "public/images/aboutus/team-planning-website-project.webp", contentType: "image/webp" }),
  );
});

const jsonLd = async (page: Page, type: string) => {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  return blocks.map((b) => JSON.parse(b)).find((b) => b["@type"] === type);
};

test.describe("blog page", () => {
  test("lists posts newest first and hides future posts", async ({ page }) => {
    once();
    await page.goto("/blog");
    await expect(page.locator(".post-card h2")).toHaveText([
      "How much does a business website cost in India?",
      "Should you build an app or a website first?",
      "How long does SEO take to work?",
      "Next.js or WordPress: which suits your business?",
      "A launch checklist for your new website",
    ]);
    // 20:30 UTC on the 4th is the 5th in India.
    await expect(page.locator(".post-card").nth(2).locator("time")).toHaveText("5 Dec 2026");
  });

  test("category buttons filter the list and say how many posts are left", async ({ page }) => {
    await page.goto("/blog");
    const filter = page.getByRole("group", { name: "Filter posts by category" });
    await expect(filter.getByRole("button")).toHaveText(["All", "Web Development", "Mobile Apps", "SEO"]);
    await filter.getByRole("button", { name: "Web Development" }).click();
    await expect(page.locator(".post-card")).toHaveCount(3);
    await expect(filter.getByRole("button", { name: "Web Development" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("main [role=status]")).toHaveText("3 posts in Web Development");
    await filter.getByRole("button", { name: "All" }).click();
    await expect(page.locator(".post-card")).toHaveCount(5);
  });

  test("every card is the same width: three in a row on a computer, one on a phone", async ({ page }) => {
    await page.goto("/blog");
    const boxes = await page.locator(".post-card").evaluateAll((cards) =>
      cards.map((c) => c.getBoundingClientRect()).map((r) => ({ top: Math.round(r.top), width: Math.round(r.width) })),
    );
    expect(new Set(boxes.map((b) => b.width)).size).toBe(1);
    expect(boxes.filter((b) => b.top === boxes[0].top)).toHaveLength(isMobile() ? 1 : 3);
    // Details on one line, so titles in a row line up. Phones have one card per row.
    if (isMobile()) return;
    const lines = await page.locator(".post-meta").evaluateAll((rows) => rows.map((r) => r.getBoundingClientRect().height));
    for (const height of lines) expect(height).toBeLessThan(30);
  });

  test("no card cuts off its text", async ({ page }) => {
    await page.goto("/blog");
    const cut = await page.locator(".post-card").evaluateAll((cards) =>
      cards.filter((c) => c.querySelector(".post-sum")!.getBoundingClientRect().bottom > c.getBoundingClientRect().bottom).length,
    );
    expect(cut).toBe(0);
  });

  test("clicking anywhere on a card opens its post", async ({ page }) => {
    await page.goto("/blog");
    // On the summary, not the title: the title's link is stretched over the card.
    const summary = page.locator(".post-card .post-sum").first();
    await summary.scrollIntoViewIfNeeded();
    const box = (await summary.boundingBox())!;
    await page.mouse.click(box.x + 20, box.y + 10);
    await expect(page).toHaveURL(new RegExp(`${POST}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("How much does a business website cost in India?");
  });

  test("without scripts every post is listed", async ({ browser, baseURL }) => {
    once();
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto("/blog");
    await expect(page.locator(".post-card")).toHaveCount(5);
    await context.close();
  });
});

test.describe("blog post", () => {
  test("shows the article with every kind of content", async ({ page }) => {
    once();
    await page.goto(POST);
    const body = page.locator(".post-body");
    await expect(page.locator(".post-head")).toContainText("By Zentric Technologies");
    await expect(page.locator(".post-head .post-meta")).toContainText("20 December 2026");
    await expect(body.getByRole("heading", { level: 2 })).toHaveText("What changes the price");
    await expect(body.locator("ul > li")).toHaveCount(3);
    await expect(body.locator("ol > li")).toHaveCount(3);
    await expect(body.locator("blockquote")).toBeVisible();
    await expect(body.getByRole("img", { name: "A notebook with a page plan" })).toBeVisible();
    await expect(body.locator("pre code")).toContainText("const nextConfig");
  });

  test("links: this site in the same tab, others in a new one, unsafe ones removed", async ({ page }) => {
    once();
    await page.goto(POST);
    const body = page.locator(".post-body");
    const inside = body.getByRole("link", { name: "website development service" });
    await expect(inside).toHaveAttribute("href", "/services/website-development");
    await expect(inside).not.toHaveAttribute("target", "_blank");
    await expect(body.getByRole("link", { name: "the web.dev guide" })).toHaveAttribute("target", "_blank");
    await expect(body.getByText("A broken link")).toBeVisible();
    await expect(body.locator('a[href^="javascript"]')).toHaveCount(0);
    await expect(body.getByRole("link")).toHaveCount(2);
  });

  test("search and sharing details come from the post", async ({ page }) => {
    once();
    await page.goto(POST);
    await expect(page).toHaveTitle("Website Cost in India: A Simple Guide | Zentric");
    const meta = (key: string) => page.locator(`meta[property="${key}"], meta[name="${key}"]`).first().getAttribute("content");
    expect(await meta("description")).toContain("What a business website costs in India");
    expect(await meta("og:type")).toBe("article");
    expect(await meta("og:image")).toMatch(/^https:\/\/cdn\.sanity\.io\/images\/6zpustzv\/production\/.*w=1200/);
    expect(await meta("article:published_time")).toBe("2026-12-20T05:00:00.000Z");
    const data = await jsonLd(page, "BlogPosting");
    expect(data.headline).toBe("How much does a business website cost in India?");
    expect(data.author.name).toBe("Zentric Technologies");
  });

  test("Keep reading starts with the same category", async ({ page }) => {
    once();
    await page.goto(POST);
    await expect(page.locator(".posts h3")).toHaveText([
      "Next.js or WordPress: which suits your business?",
      "A launch checklist for your new website",
      "Should you build an app or a website first?",
    ]);
  });

  test("a post published after the build opens without a redeploy", async ({ page }) => {
    once();
    const res = await page.goto("/blog/published-after-the-build");
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Published after the build");
  });

  test("future and unknown posts are not found", async ({ page }) => {
    once();
    for (const slug of ["from-the-future", "no-such-post"]) {
      const res = await page.goto(`/blog/${slug}`);
      expect(res?.status(), slug).toBe(404);
    }
  });

  test("pictures, text and long code lines stay inside the column", async ({ page }) => {
    await page.goto(POST);
    const column = (await page.locator(".post-body").boundingBox())!;
    for (const sel of [".post-cover", ".post-body figure img", ".post-code"]) {
      const box = (await page.locator(sel).first().boundingBox())!;
      expect(Math.round(box.x), sel).toBe(Math.round(column.x));
      expect(box.x + box.width, sel).toBeLessThanOrEqual(column.x + column.width + 1);
    }
  });
});

test("post breadcrumbs stay on one line, however long the title", async ({ page }) => {
  await page.goto(POST);
  expect((await page.locator(".post-head .crumbs ol").boundingBox())!.height).toBeLessThan(40);
});

test("Blog is in the menu and footer, marked on posts too, and the sitemap lists every post", async ({ page, request }) => {
  await page.goto(POST);
  if (isMobile()) await page.getByRole("button", { name: "Open menu" }).tap();
  const nav = page.getByRole("navigation", { name: isMobile() ? "Mobile" : "Main" });
  const link = nav.getByRole("link", { name: "Blog", exact: true });
  await expect(link).toBeVisible();
  if (!isMobile()) await expect(link).toHaveClass(/cur/);
  await expect(page.locator("footer.foot").getByRole("link", { name: "Blog", exact: true })).toHaveAttribute("href", "/blog");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>https://zentrictechnologies.in/blog</loc>");
  expect(sitemap).toContain(`<loc>https://zentrictechnologies.in${POST}</loc>`);
  expect(sitemap).not.toContain("from-the-future");
});
