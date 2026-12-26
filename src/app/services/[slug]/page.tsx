import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BuildStage from "@/components/hero/BuildStage";
import PageHero from "@/components/hero/PageHero";
import JsonLd, { ORG_ID } from "@/components/JsonLd";
import CmsMock from "@/components/mocks/CmsMock";
import CodeToAppMock from "@/components/mocks/CodeToAppMock";
import SeoChartMock from "@/components/mocks/SeoChartMock";
import { ServiceRows } from "@/components/ServiceRow";
import CtaBand from "@/components/sections/CtaBand";
import Faq from "@/components/sections/Faq";
import StepsGrid from "@/components/sections/StepsGrid";
import { PlanButton, WhatsAppButton } from "@/components/ui/Button";
import SectionHead from "@/components/ui/SectionHead";
import TechChips from "@/components/ui/TechChips";
import TextLink from "@/components/ui/TextLink";
import { getServiceSummary } from "@/data/service-list";
import { BUILD_PROCESS, SERVICES, getService } from "@/data/services";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

/** Decorative hero visual per service. */
function heroVisual(slug: string) {
  switch (slug) {
    case "mobile-app-development":
    case "react-native-flutter-apps":
      return <CodeToAppMock solo />;
    case "ecommerce-development":
      return <BuildStage variant="store" />;
    case "seo":
    case "digital-marketing":
      return <SeoChartMock solo />;
    case "website-maintenance":
      return <CmsMock solo />;
    default:
      return <BuildStage />;
  }
}

/** Build services get a tailored CTA and steps heading ("website", "mobile app" ...). */
const BUILD_NOUN: Record<string, string> = {
  "website-development": "website",
  "nextjs-development": "Next.js site",
  "mobile-app-development": "mobile app",
  "react-native-flutter-apps": "cross-platform app",
  "wordpress-development": "WordPress site",
  "ecommerce-development": "online store",
  "cms-development": "CMS",
};

/** Clients outside India are served for these. */
const INTERNATIONAL = new Set(["nextjs-development", "mobile-app-development", "react-native-flutter-apps"]);

/** Link words to /hire-developers on the services clients abroad use most (each page has its own words). */
const HIRE_LINK: Record<string, string> = {
  "nextjs-development": "hire Next.js developers in India",
  "mobile-app-development": "hire app developers in India",
  "react-native-flutter-apps": "hire React Native and Flutter developers",
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  const summary = getServiceSummary(slug);
  if (!service || !summary) notFound();

  const path = `/services/${service.slug}`;
  const related = service.related.map(getServiceSummary).filter((s) => s !== undefined);
  const process = service.process ?? BUILD_PROCESS;
  const showPrice = Boolean(service.startingPrice && service.timeline);
  const noun = BUILD_NOUN[service.slug];
  const a = (word: string) => (/^[aeiou]/i.test(word) ? "an" : "a");

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    serviceType: summary.name,
    description: service.metaDescription,
    url: `${SITE.url}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "Country", name: "India" },
      ...(INTERNATIONAL.has(service.slug)
        ? [
            { "@type": "Country", name: "United States" },
            { "@type": "Country", name: "United Kingdom" },
            { "@type": "Country", name: "United Arab Emirates" },
          ]
        : []),
    ],
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd(service.faqs)} />

      <PageHero
        breadcrumbs={[
          { name: "Services", path: "/services" },
          { name: summary.name, path },
        ]}
        title={service.h1}
        lede={service.intro[0]}
        visual={heroVisual(service.slug)}
      >
        <PlanButton />
        <WhatsAppButton />
      </PageHero>

      <section className="band pt-[clamp(40px,5vw,72px)]!" aria-labelledby="h-inc">
        <div className="wrap">
          <SectionHead id="h-inc" title="What’s included" lede={service.intro[1]} />
          <ul className="grid-f">
            {service.features.map((f, i) => (
              <li key={f.title} className="tile">
                <span className="ficon" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-11">Built with</h3>
          <TechChips items={service.technologies} />
        </div>
      </section>

      <StepsGrid
        steps={process}
        title={service.process ? "How we work" : `How ${a(noun ?? summary.name)} ${noun ?? summary.name.toLowerCase()} project runs`}
        lede={
          service.process
            ? "A clear routine with a report at the end of each month, so you can see what was done and what comes next."
            : "Every project follows the same steps, so you always know what happens next and what we need from you."
        }
      />

      {showPrice && (
        <section className="band pb-0!" aria-labelledby="h-price">
          <div className="wrap">
            <h2 id="h-price" className="mb-7">
              Price and timeline
            </h2>
            <div className="grid-2">
              <div className="tile">
                <p>Starting price</p>
                <p className="big-num text-ink!">{service.startingPrice}</p>
              </div>
              <div className="tile">
                <p>Typical timeline</p>
                <p className="big-num text-ink!">{service.timeline}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <Faq
        faqs={service.faqs}
        title={`${summary.name} questions`}
        lede={
          HIRE_LINK[service.slug] ? (
            <>
              Answers to what clients ask before they start. Based outside India? You can{" "}
              <TextLink href="/hire-developers">{HIRE_LINK[service.slug]}</TextLink> for a fixed-price project or by the
              month.
            </>
          ) : (
            "Answers to what clients ask before they start."
          )
        }
        headingId="h-faq"
      />

      {/* TODO: add 1–2 portfolio examples for this service once case studies are ready. */}

      <section className="band pt-0!" aria-labelledby="h-rel">
        <div className="wrap">
          <h2 id="h-rel" className="mb-7">
            Related services
          </h2>
          <ServiceRows services={related} className="grid-f" />
        </div>
      </section>

      <CtaBand title={noun ? `Ready for ${a(noun)} ${noun} that brings enquiries?` : undefined} />
    </>
  );
}
