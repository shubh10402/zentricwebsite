import { SITE, SOCIAL_LINKS } from "@/lib/site";

/** Renders one JSON-LD block. `<` is escaped so content can never close the script tag. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const ORG_ID = `${SITE.url}/#organization`;

/**
 * Site-wide business and website schema. No street address, postcode, geo,
 * opening hours, ratings or reviews: there is no office and no reviews on the site yet.
 */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/icon.png`,
        image: `${SITE.url}/opengraph-image`,
        description: SITE.description,
        telephone: SITE.phone,
        email: SITE.email,
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.city,
          addressRegion: SITE.region,
          addressCountry: SITE.country,
        },
        areaServed: [
          { "@type": "City", name: "Ahmedabad" },
          { "@type": "City", name: "Gandhinagar" },
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
        // TODO: add the Google Business Profile URL here once it exists
        sameAs: SOCIAL_LINKS,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-IN",
      },
    ],
  };
}
