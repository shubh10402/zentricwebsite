import { CalendarClock, Clock3, FileCheck2 } from "lucide-react";
import PageHero from "@/components/hero/PageHero";
import JsonLd, { ORG_ID } from "@/components/JsonLd";
import { ServiceRows } from "@/components/ServiceRow";
import CtaBand from "@/components/sections/CtaBand";
import Faq from "@/components/sections/Faq";
import StepsGrid from "@/components/sections/StepsGrid";
import ZoneClocks from "@/components/sections/ZoneClocks";
import { PlanButton, WhatsAppButton } from "@/components/ui/Button";
import SectionHead from "@/components/ui/SectionHead";
import { getServiceSummary } from "@/data/service-list";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const description =
  "Hire web and app developers in India from Zentric Technologies. Next.js, React Native, Flutter and WordPress work for US, UK, European and UAE clients.";

export const metadata = pageMetadata({
  title: "Hire Web & App Developers in India",
  description,
  path: "/hire-developers",
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Hire web and app developers in India",
  serviceType: "Dedicated web and app developers",
  description,
  url: `${SITE.url}/hire-developers`,
  provider: { "@id": ORG_ID },
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Place", name: "Europe" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "India" },
  ],
};

const hireFor = [
  "nextjs-development",
  "mobile-app-development",
  "react-native-flutter-apps",
  "ecommerce-development",
  "wordpress-development",
  "website-maintenance",
]
  .map(getServiceSummary)
  .filter((s) => s !== undefined);

// TODO: confirm both engagement models are offered, and add rates if you want to show them.
const models = [
  {
    title: "Fixed-price project",
    text: "Scope, price and timeline agreed in writing before work starts. Suits a new website, an app MVP or a redesign with clear requirements.",
    icon: FileCheck2,
  },
  {
    title: "Monthly dedicated developer",
    text: "A developer from our team working on your product each month. Suits ongoing feature work, maintenance and products that change often.",
    icon: CalendarClock,
  },
];

const zones = [
  {
    region: "Dubai and the UAE",
    diff: "India is 1 h 30 min ahead",
    text: "Almost the whole working day overlaps, so calls fit easily on either side.",
  },
  {
    region: "United Kingdom",
    diff: "India is 4 h 30 min ahead (5 h 30 min in winter)",
    text: "UK mornings overlap with Indian afternoons, which is when we schedule calls and reviews.",
  },
  {
    region: "Central Europe",
    diff: "India is 3 h 30 min ahead (4 h 30 min in winter)",
    text: "Your morning is our afternoon, which leaves shared hours each day for calls and reviews.",
  },
  {
    region: "United States",
    diff: "India is 9 h 30 min to 13 h 30 min ahead",
    text: "We agree a call window that suits both sides and send written updates at the end of our day, ready for the start of yours.",
  },
];

const steps = [
  { title: "Send your brief", text: "Share what you want built, your deadline and any designs or documents you already have." },
  { title: "Free consultation", text: "A video call to go through requirements, questions and the technology that fits." },
  { title: "Written proposal", text: "Scope, price, timeline and the engagement model, agreed before any work starts." },
  { title: "Build with updates", text: "Regular progress updates and a preview link, so you see the work as it takes shape." },
  { title: "Launch and support", text: "We deploy, hand over access and stay on for fixes and the next round of features." },
];

const faqs = [
  {
    q: "Why hire developers in India?",
    a: "India has a large pool of experienced developers, and rates are usually lower than in the US, UK or UAE. Working with an agency also gives you design, development and testing from one team, under one contract.",
  },
  {
    q: "How do we communicate during the project?",
    a: "Over email, WhatsApp and video calls, in English. You get regular progress updates and a preview link to check the work as it is built.",
  },
  {
    q: "Can you work with our existing team and tools?",
    a: "Yes. We can work in your Git repository, project tracker and chat tools, and follow your code review process.",
  },
  {
    q: "Which technologies do your developers use?",
    a: "Next.js, React, Node.js, React Native, Flutter, Laravel, WordPress and Shopify, among others. The full list is on our services page.",
  },
  {
    q: "How is the work checked before launch?",
    a: "We test every project on phones and computers before launch. You get to see it and review it too, before it goes live.",
  },
  {
    q: "What happens after launch?",
    a: "Free maintenance is included for a short period after launch, and we fix any problem that comes up in that time. After that, ongoing maintenance is a paid service.",
  },
  {
    q: "How do we get started?",
    a: "Send your project details through the contact form or WhatsApp. We reply within 24 hours to book a free consultation call.",
  },
];

export default function HireDevelopersPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        breadcrumbs={[{ name: "Hire developers", path: "/hire-developers" }]}
        title="Hire web & app developers in India"
        lede="Zentric Technologies builds websites, web apps and mobile apps for startups and businesses in the US, UK, Europe, Dubai and beyond, from our team in India."
        visual={
          <div className="ink-card">
            <p className="mb-5 text-[1.15rem] font-semibold tracking-[-0.02em]">Your day, our day</p>
            <ZoneClocks large />
          </div>
        }
      >
        <PlanButton />
        <WhatsAppButton />
      </PageHero>

      <section className="band pt-[clamp(40px,5vw,72px)]!" aria-labelledby="h-hire">
        <div className="wrap">
          <SectionHead
            id="h-hire"
            title="What you can hire us for"
            lede="Product builds, store builds and ongoing development, handled by one team that designs, codes and tests."
          />
          <ServiceRows services={hireFor} className="grid-f" />
        </div>
      </section>

      <section className="band tint-band" aria-labelledby="h-models">
        <div className="wrap">
          <SectionHead id="h-models" title="Two ways to work with us" lede="Pick the model that matches how defined your project is today." />
          <ul className="grid-2">
            {models.map((m) => (
              <li key={m.title} className="tile tile-hover p-[clamp(26px,3vw,36px)]!">
                <span className="ficon" aria-hidden="true">
                  <m.icon />
                </span>
                <h3 className="mt-2 text-[1.5rem]!">{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="h-zones">
        <div className="wrap">
          <SectionHead
            id="h-zones"
            title="Working across time zones"
            lede="Our team works on India Standard Time (UTC+5:30). Here is how that lines up with your working day."
          />
          <ul className="grid-2">
            {zones.map((z) => (
              <li key={z.region} className="tile">
                <span className="ficon" aria-hidden="true">
                  <Clock3 />
                </span>
                <h3>{z.region}</h3>
                <p className="font-semibold text-acc!">{z.diff}</p>
                <p>{z.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StepsGrid
        steps={steps}
        title="How an engagement starts"
        lede="From the first message to launch, each step ends with something you can review."
      />

      <Faq faqs={faqs} title="Questions from international clients" />

      <CtaBand />
    </>
  );
}
