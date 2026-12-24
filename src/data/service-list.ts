// Lightweight service index used by the navbar, footer and service cards.
// Full page content lives in data/services.ts (server-only, kept out of client bundles).
export type ServiceSummary = {
  slug: string;
  /** Short name for menus and cards. */
  name: string;
  /** One line for menus and cards, under 90 characters. */
  short: string;
  /** Shown first on the homepage and in the menu. */
  featured?: boolean;
};

export const SERVICE_LIST: ServiceSummary[] = [
  {
    slug: "website-development",
    name: "Website Development",
    short: "Business websites that load fast, rank on Google and turn visitors into enquiries.",
    featured: true,
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    short: "Android and iOS apps, from the first prototype to the Play Store and App Store.",
    featured: true,
  },
  {
    slug: "nextjs-development",
    name: "Next.js Development",
    short: "React and Next.js sites and web apps, rendered on the server for fast pages.",
    featured: true,
  },
  {
    slug: "ecommerce-development",
    name: "Ecommerce Development",
    short: "Online stores on Shopify or WooCommerce, with payments, shipping and GST invoices.",
    featured: true,
  },
  {
    slug: "seo",
    name: "SEO Services",
    short: "Technical fixes, keyword research and content that bring searchers to your site.",
    featured: true,
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    short: "Google Ads, social media and content campaigns measured by the leads they bring.",
    featured: true,
  },
  {
    slug: "react-native-flutter-apps",
    name: "React Native & Flutter Apps",
    short: "One codebase for Android and iOS, so you launch on both stores together.",
  },
  {
    slug: "wordpress-development",
    name: "WordPress Development",
    short: "Custom WordPress themes and plugins your team can update without a developer.",
  },
  {
    slug: "cms-development",
    name: "CMS Development",
    short: "Content systems on WordPress, Strapi or a headless CMS, built around how you publish.",
  },
  {
    slug: "website-maintenance",
    name: "Website Maintenance",
    short: "Updates, backups, security checks and fixes, so your site keeps working after launch.",
  },
];

export type ServiceGroupKey = "build" | "manage" | "grow";

/** The three groups used by the menu, the homepage tabs and the services page. */
export const SERVICE_GROUPS: { key: ServiceGroupKey; name: string; text: string; slugs: string[] }[] = [
  {
    key: "build",
    name: "Build",
    text: "Websites, web apps and mobile apps, designed and coded from scratch.",
    slugs: ["website-development", "nextjs-development", "mobile-app-development", "react-native-flutter-apps"],
  },
  {
    key: "manage",
    name: "Manage",
    text: "Platforms your team can run day to day, and the care that keeps them working.",
    slugs: ["wordpress-development", "ecommerce-development", "cms-development", "website-maintenance"],
  },
  {
    key: "grow",
    name: "Grow",
    text: "Search and advertising work that brings customers to what we built.",
    slugs: ["seo", "digital-marketing"],
  },
];

export const FEATURED_SERVICES = SERVICE_LIST.filter((s) => s.featured);

export function getServiceSummary(slug: string) {
  return SERVICE_LIST.find((s) => s.slug === slug);
}

export function servicesInGroup(key: ServiceGroupKey) {
  const group = SERVICE_GROUPS.find((g) => g.key === key)!;
  return group.slugs.map((slug) => getServiceSummary(slug)!);
}
