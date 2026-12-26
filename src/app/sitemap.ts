import type { MetadataRoute } from "next";
import { SERVICE_LIST } from "@/data/service-list";
import { SITE } from "@/lib/site";

/**
 * Real last-changed dates per page (not the build time), so Google can trust
 * lastmod. Update a page's date when its content changes.
 */
const V2_LAUNCH = "2026-12-25";
const HIRE_UPDATE = "2026-12-26";
const LAST_MODIFIED: Record<string, string> = {
  "": HIRE_UPDATE,
  "/services": V2_LAUNCH,
  "/hire-developers": HIRE_UPDATE,
  "/aboutus": V2_LAUNCH,
  "/contact": V2_LAUNCH,
};
const SERVICE_LAST_MODIFIED: Record<string, string> = {
  "nextjs-development": HIRE_UPDATE,
  "mobile-app-development": HIRE_UPDATE,
  "react-native-flutter-apps": HIRE_UPDATE,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    ...SERVICE_LIST.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
    { path: "/hire-developers", priority: 0.8, changeFrequency: "monthly" },
    { path: "/aboutus", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
    // When new pages are added (portfolio, blog), add them here or generate them from their data files.
  ];

  return pages.map(({ path, priority, changeFrequency }) => {
    const slug = path.startsWith("/services/") ? path.slice("/services/".length) : "";
    const date = LAST_MODIFIED[path] ?? SERVICE_LAST_MODIFIED[slug] ?? V2_LAUNCH;
    return {
      url: `${SITE.url}${path}`,
      lastModified: new Date(date),
      changeFrequency,
      priority,
    };
  });
}
