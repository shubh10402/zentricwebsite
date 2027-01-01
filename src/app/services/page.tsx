import PageHero from "@/components/hero/PageHero";
import JsonLd from "@/components/JsonLd";
import GroupJump from "@/components/sections/GroupJump";
import CtaBand from "@/components/sections/CtaBand";
import ServiceGroups from "@/components/sections/ServiceGroups";
import StepsGrid from "@/components/sections/StepsGrid";
import TechGrid from "@/components/sections/TechGrid";
import { PlanButton } from "@/components/ui/Button";
import { SERVICE_LIST } from "@/data/service-list";
import { BUILD_PROCESS } from "@/data/services";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

const description =
  "Web development, mobile apps, WordPress, SEO, PPC and website maintenance under one roof. Explore our services and get a custom plan for your business.";

export const metadata = pageMetadata({
  title: "Web, App, SEO & Digital Marketing Services",
  description,
  path: "/services",
});

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Zentric Technologies services",
  itemListElement: SERVICE_LIST.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.name,
    url: `${SITE.url}/services/${s.slug}`,
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("CollectionPage", "Web, app, SEO and digital marketing services", "/services", description)} />
      <JsonLd data={itemListJsonLd} />
      <PageHero
        breadcrumbs={[{ name: "Services", path: "/services" }]}
        title="Web, app, SEO and digital marketing services"
        lede="Ten services across building, running and growing your business online. Hire us for one, or let one team handle the whole project."
        visual={<GroupJump />}
        wideText
      >
        <PlanButton />
      </PageHero>
      <ServiceGroups />
      <StepsGrid
        steps={BUILD_PROCESS}
        title="How a project runs"
        lede="Every project follows the same steps, so you always know what happens next and what we need from you."
      />
      <TechGrid />
      <CtaBand />
    </>
  );
}
