import JsonLd from "@/components/JsonLd";
import HomeHero from "@/components/hero/HomeHero";
import CtaBand from "@/components/sections/CtaBand";
import Faq from "@/components/sections/Faq";
import ProcessPinned from "@/components/sections/ProcessPinned";
import ProjectPlanner from "@/components/sections/ProjectPlanner";
import ServiceTabs from "@/components/sections/ServiceTabs";
import TechMarquee from "@/components/sections/TechMarquee";
import WhyBento from "@/components/sections/WhyBento";
import TextLink from "@/components/ui/TextLink";
import { BUILD_PROCESS } from "@/data/services";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Website & App Development Company in Ahmedabad | Zentric",
  absoluteTitle: true,
  description:
    "Zentric Technologies builds fast websites, mobile apps and SEO campaigns for growing businesses in Ahmedabad and across India. Get a free quote today.",
  path: "/",
});

const homeFaqs = [
  {
    q: "Where is Zentric Technologies based?",
    a: "We are based in Ahmedabad, Gujarat, and work with businesses across India and abroad, including clients in the US, UK and UAE.",
  },
  {
    q: "What services does Zentric Technologies offer?",
    a: "Website development, Next.js development, mobile app development (native, React Native and Flutter), WordPress and CMS development, ecommerce stores, SEO, digital marketing and website maintenance.",
  },
  {
    q: "How much does a website or app cost?",
    a: "It depends on the pages, features and integrations you need. After a free consultation we send a written quote with a fixed price for the agreed scope, so there are no surprises later.",
  },
  {
    q: "How long does a project take?",
    a: "A business website takes less time than a store or an app with logins and payments. Your quote includes a timeline with dates for design approval, development and launch.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer website maintenance covering updates, backups, security checks, fixes and new features, for sites we built and sites built by others.",
  },
  {
    q: "Can you redesign or improve my existing website?",
    a: "Yes. We start with a review of your current site's speed, SEO and design, then recommend a fix list or a rebuild, whichever costs you less for the result you want.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <HomeHero />
      <TechMarquee />
      <ServiceTabs />
      <ProcessPinned
        steps={BUILD_PROCESS}
        title="From first call to launch, in six clear steps"
        lede="Every project follows the same route, so you always know what happens next and what we need from you."
      />
      <section className="band tint-band" aria-labelledby="h-plan">
        <div className="wrap">
          <ProjectPlanner
            headingId="h-plan"
            title="Plan your project in a minute"
            lede="Pick what you need and get a clear brief, ready to send to us here or on WhatsApp. No obligation."
          />
        </div>
      </section>
      <WhyBento />
      <Faq
        faqs={homeFaqs}
        title="Questions clients ask first"
        lede={
          <>
            Based outside India? See how to <TextLink href="/hire-developers">hire our web and app developers</TextLink>.
            Anything else, ask us on WhatsApp.
          </>
        }
        flushTop
      />
      <CtaBand />
    </>
  );
}
