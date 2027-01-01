/** Sample blog content for the tests, in the shape Sanity stores it. Never shown on the real site. */

let key = 0;
const k = () => `k${++key}`;
const span = (text, marks = []) => ({ _type: "span", _key: k(), text, marks });
const block = (style, children, extra = {}) => ({
  _type: "block",
  _key: k(),
  style,
  markDefs: [],
  children: typeof children === "string" ? [span(children)] : children,
  ...extra,
});
const p = (text) => block("normal", text);
const item = (listItem, text) => block("normal", text, { listItem, level: 1 });
const image = (n, alt) => ({
  _type: "image",
  asset: { _type: "reference", _ref: `image-${String(n).repeat(40)}-1600x1200-jpg` },
  alt,
});
const filler =
  "A good website answers the questions people ask before they call you. It says what you do, who it is for and what happens next, in words your customers use themselves. ";

const category = (id, title, order) => ({ _id: `category-${id}`, _type: "category", title, order });
const post = ({ id, title, cat, date, n, body, ...rest }) => ({
  _id: id,
  _type: "post",
  _updatedAt: date,
  title,
  slug: { _type: "slug", current: id },
  excerpt: `A short summary of ${title.toLowerCase()}, written in plain words for business owners.`,
  cover: image(n, `Cover picture ${n}`),
  category: { _type: "reference", _ref: `category-${cat}` },
  publishedAt: date,
  body: body ?? [p(filler.repeat(4))],
  ...rest,
});

const richBody = [
  p(filler.repeat(5)),
  block("h2", "What changes the price"),
  block(
    "normal",
    [
      span("Most of the cost is "),
      span("design and content", ["strong"]),
      span(", not code. See our "),
      span("website development service", ["in"]),
      span(", or read "),
      span("the web.dev guide", ["out"]),
      span(" on speed. "),
      span("A broken link", ["bad"]),
      span(" stays plain text, and "),
      span("npm run build", ["code"]),
      span(" is shown as code."),
    ],
    {
      markDefs: [
        { _type: "link", _key: "in", href: "https://zentrictechnologies.in/services/website-development" },
        { _type: "link", _key: "out", href: "https://web.dev/learn/performance" },
        { _type: "link", _key: "bad", href: "javascript:alert(1)" },
      ],
    },
  ),
  item("bullet", "Number of pages and who writes them"),
  item("bullet", "Online payments, bookings or logins"),
  item("bullet", "Photos: yours, or bought"),
  block("h3", "A simple order of work"),
  item("number", "List the pages"),
  item("number", "Write the words"),
  item("number", "Design, then build"),
  block("blockquote", "If the words are clear, the design has something to show."),
  { ...image(7, "A notebook with a page plan"), _key: k(), caption: "A page plan fits on one sheet of paper." },
  {
    _type: "codeBlock",
    _key: k(),
    label: "next.config.ts",
    code: 'const nextConfig = {\n  images: { formats: ["image/avif", "image/webp"] }, // a long line that has to scroll sideways on a phone, not stretch the page\n};',
  },
  p(filler.repeat(3)),
];

/** Published after the site was built: see fake-sanity.mjs. */
export const AFTER_BUILD_ID = "published-after-the-build";

export const DOCUMENTS = [
  category("web-development", "Web Development", 1),
  category("mobile-apps", "Mobile Apps", 2),
  category("seo", "SEO", 3),
  category("business-tips", "Business Tips", 4),
  post({
    id: "website-cost-in-india",
    title: "How much does a business website cost in India?",
    cat: "web-development",
    date: "2026-12-20T05:00:00.000Z",
    n: 1,
    body: richBody,
    seoTitle: "Website Cost in India: A Simple Guide",
    seoDescription: "What a business website costs in India, what changes the price and how to plan your budget.",
  }),
  post({ id: "app-or-website-first", title: "Should you build an app or a website first?", cat: "mobile-apps", date: "2026-12-12T05:00:00.000Z", n: 2 }),
  // 20:30 UTC is already the next day in India.
  post({ id: "how-long-seo-takes", title: "How long does SEO take to work?", cat: "seo", date: "2026-12-04T20:30:00.000Z", n: 3 }),
  post({ id: "nextjs-or-wordpress", title: "Next.js or WordPress: which suits your business?", cat: "web-development", date: "2026-11-25T05:00:00.000Z", n: 4 }),
  post({ id: "website-launch-checklist", title: "A launch checklist for your new website", cat: "web-development", date: "2026-11-15T05:00:00.000Z", n: 5 }),
  post({ id: "from-the-future", title: "This post has a future date", cat: "seo", date: "2099-01-01T00:00:00.000Z", n: 6 }),
  post({ id: AFTER_BUILD_ID, title: "Published after the build", cat: "seo", date: "2026-12-24T05:00:00.000Z", n: 8 }),
];
