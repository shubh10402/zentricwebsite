// Technology names and their real logos (served locally from /public/images/tech).
// Logos are trademarks of their owners.
export type Tech = { name: string; icon: string };

const t = (name: string, file: string): Tech => ({ name, icon: `/images/tech/${file}.svg` });

export const TECH = {
  react: t("React", "react"),
  nextjs: t("Next.js", "nextdotjs"),
  javascript: t("JavaScript", "javascript"),
  typescript: t("TypeScript", "typescript"),
  tailwind: t("Tailwind CSS", "tailwindcss"),
  bootstrap: t("Bootstrap", "bootstrap"),
  node: t("Node.js", "nodedotjs"),
  express: t("Express.js", "express"),
  php: t("PHP", "php"),
  python: t("Python", "python"),
  laravel: t("Laravel", "laravel"),
  django: t("Django", "django"),
  graphql: t("GraphQL", "graphql"),
  reactNative: t("React Native", "react"),
  flutter: t("Flutter", "flutter"),
  dart: t("Dart", "dart"),
  expo: t("Expo", "expo"),
  kotlin: t("Kotlin", "kotlin"),
  swift: t("Swift", "swift"),
  android: t("Android", "android"),
  ios: t("iOS", "apple"),
  firebase: t("Firebase", "firebase"),
  wordpress: t("WordPress", "wordpress"),
  shopify: t("Shopify", "shopify"),
  woocommerce: t("WooCommerce", "woo"),
  strapi: t("Strapi", "strapi"),
  mongodb: t("MongoDB", "mongodb"),
  mysql: t("MySQL", "mysql"),
  postgresql: t("PostgreSQL", "postgresql"),
  redis: t("Redis", "redis"),
  supabase: t("Supabase", "supabase"),
  prisma: t("Prisma", "prisma"),
  aws: t("AWS", "aws"),
  googleCloud: t("Google Cloud", "googlecloud"),
  azure: t("Azure", "azure"),
  cloudflare: t("Cloudflare", "cloudflare"),
  docker: t("Docker", "docker"),
  vercel: t("Vercel", "vercel"),
  netlify: t("Netlify", "netlify"),
  render: t("Render", "render"),
  railway: t("Railway", "railway"),
  razorpay: t("Razorpay", "razorpay"),
  stripe: t("Stripe", "stripe"),
  paypal: t("PayPal", "paypal"),
  figma: t("Figma", "figma"),
  searchConsole: t("Google Search Console", "googlesearchconsole"),
  analytics: t("Google Analytics", "googleanalytics"),
  tagManager: t("Google Tag Manager", "googletagmanager"),
  googleAds: t("Google Ads", "googleads"),
  meta: t("Meta Ads", "meta"),
  instagram: t("Instagram", "instagram"),
} satisfies Record<string, Tech>;

export type TechKey = keyof typeof TECH;

export const TECH_CATEGORIES: { title: string; tagline: string; items: TechKey[] }[] = [
  {
    title: "Frontend development",
    tagline: "Interfaces that load fast and work on every screen size.",
    items: ["react", "nextjs", "javascript", "typescript", "tailwind", "bootstrap"],
  },
  {
    title: "Backend development",
    tagline: "APIs, logins, payments and the business logic behind them.",
    items: ["node", "express", "php", "python", "laravel", "django"],
  },
  {
    title: "Mobile app development",
    tagline: "Android and iOS apps, native or from one shared codebase.",
    items: ["reactNative", "flutter", "android", "ios", "firebase"],
  },
  {
    title: "CMS and ecommerce",
    tagline: "Content and stores your team can run without a developer.",
    items: ["wordpress", "shopify", "woocommerce", "strapi"],
  },
  {
    title: "Databases",
    tagline: "Where your customers, orders and content are stored and kept safe.",
    items: ["mongodb", "mysql", "postgresql", "redis", "supabase", "prisma"],
  },
  {
    title: "Cloud and DevOps",
    tagline: "Hosting, deployment and delivery that grow with your traffic.",
    items: ["aws", "googleCloud", "azure", "cloudflare", "docker", "vercel", "netlify", "render", "railway"],
  },
];

/** Logos shown in the homepage hero strip. */
export const HERO_TECH: TechKey[] = ["nextjs", "react", "reactNative", "flutter", "wordpress", "shopify", "node", "aws"];
