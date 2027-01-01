import type { Metadata } from "next";
import { SITE } from "@/lib/site";

type PageMeta = {
  /** Page title. The root layout template appends " | Zentric" (keeps titles under 60 characters). */
  title: string;
  description: string;
  /** Route path starting with "/", e.g. "/services/seo". */
  path: string;
  /** Use the title as-is, without the brand template. */
  absoluteTitle?: boolean;
  noindex?: boolean;
  /** Blog posts: dates for link previews, and the post's own 1200 x 630 picture. */
  article?: { publishedTime: string; modifiedTime: string; image?: { url: string; alt: string } };
};

/**
 * Builds complete page metadata. Next.js replaces (not merges) the
 * openGraph and twitter objects per page, so every page needs them in full.
 */
export function pageMetadata({ title, description, path, absoluteTitle, noindex, article }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.shortName}`;
  // Named explicitly: a page that sets openGraph loses the root opengraph-image file.
  const image = {
    width: 1200,
    height: 630,
    ...(article?.image ?? { url: "/opengraph-image", alt: `${SITE.name}, ${SITE.city}` }),
  };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...(article
        ? { type: "article", publishedTime: article.publishedTime, modifiedTime: article.modifiedTime }
        : { type: "website" }),
      locale: "en_IN",
      siteName: SITE.name,
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** A WebPage-type node (CollectionPage, AboutPage, ContactPage) tied to the site. */
export function webPageJsonLd(type: "CollectionPage" | "AboutPage" | "ContactPage", name: string, path: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url: `${SITE.url}${path}`,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#organization` },
  };
}
