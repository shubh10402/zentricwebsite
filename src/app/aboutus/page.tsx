import Image from "next/image";
import { BadgeCheck, Lightbulb, TrendingUp, Users } from "lucide-react";
import PageHero from "@/components/hero/PageHero";
import JsonLd from "@/components/JsonLd";
import CtaBand from "@/components/sections/CtaBand";
import ZoneClocks from "@/components/sections/ZoneClocks";
import SectionHead from "@/components/ui/SectionHead";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const description =
  "Get to know Zentric Technologies, a web, app and digital marketing company in Ahmedabad. See how we work and what we stand for.";

export const metadata = pageMetadata({
  title: "About Us – Web & App Developers in Ahmedabad",
  description,
  path: "/aboutus",
});

const pillars = [
  {
    title: "Building businesses through technology",
    text: "We create websites, apps and campaigns that help businesses reach more customers and serve them better.",
    image: "/images/aboutus/digital-marketing-results.webp",
    alt: "Marketing results and analytics dashboard on a large screen",
  },
  {
    title: "Technology you can rely on",
    text: "A written scope before work starts, regular updates while we build, and a team that answers after launch.",
    image: "/images/aboutus/client-partnership.webp",
    alt: "Two people shaking hands over connected puzzle pieces",
  },
  {
    title: "Results you can measure",
    text: "More enquiries, faster pages, fewer hours spent updating the site. Tracking goes in before launch, not after.",
    image: "/images/aboutus/business-growth.webp",
    alt: "Person pushing a gear up rising bar-chart steps",
  },
];

const values = [
  {
    title: "Innovation",
    text: "We use modern, well-supported technology so your product stays fast and easy to extend.",
    icon: Lightbulb,
  },
  {
    title: "Quality",
    text: "Every page is reviewed and tested on real devices before it reaches your customers.",
    icon: BadgeCheck,
  },
  {
    title: "Growth",
    text: "We build with your next stage in mind, so adding features later does not mean starting over.",
    icon: TrendingUp,
  },
  {
    title: "Partnership",
    text: "Good results come from close collaboration, so you always know where your project stands.",
    icon: Users,
  },
];

export default function AboutUsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("AboutPage", "About Zentric Technologies", "/aboutus", description)} />
      <PageHero
        breadcrumbs={[{ name: "About us", path: "/aboutus" }]}
        title="About Zentric Technologies"
        lede="A website, app and digital marketing company in Ahmedabad, working with businesses across India and abroad."
        visual={
          <div className="ill aspect-[1.5/1]">
            <Image
              src="/images/home/web-development-team-ahmedabad.webp"
              alt="Zentric Technologies team planning a website project in Ahmedabad"
              fill
              priority
              sizes="(max-width: 900px) 92vw, 600px"
            />
          </div>
        }
      />

      <section className="band dark-band" aria-labelledby="h-who">
        <div className="wrap">
          <SectionHead
            id="h-who"
            top
            flush
            title="Every business starts with an idea. Our job is to turn yours into something customers use."
            lede={
              <div>
                <p className="lede">
                  Zentric Technologies works with growing businesses across India and abroad. Each
                  project starts with your goals and your buyers; the technology and the plan come after.
                </p>
                <p className="lede mt-4">
                  We build for the long term. The same team that launches your project stays on for updates, new
                  features and marketing as your business grows.
                </p>
              </div>
            }
          />
          {/* TODO: founder name, photo and LinkedIn, year started and team size go here once confirmed.
              Real people and real numbers help the About page (E-E-A-T); do not publish estimates. */}
        </div>
      </section>

      <section className="band" aria-labelledby="h-ppi">
        <div className="wrap">
          <SectionHead
            id="h-ppi"
            title="Our purpose, promise and impact"
            lede="Three things we hold ourselves to on every project."
          />
          <ul className="grid-f">
            {pillars.map((p) => (
              <li key={p.title} className="tile tile-hover">
                <div className="ill aspect-[1.3/1]">
                  <Image src={p.image} alt={p.alt} fill sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 400px" />
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band pt-0!" aria-labelledby="h-vals">
        <div className="wrap">
          <SectionHead
            id="h-vals"
            title="What we stand for"
            lede="Four values that shape how we plan, build and support every project."
          />
          <ul className="bento mt-0! auto-rows-auto!">
            {values.map((v) => (
              <li key={v.title} className="tile tile-hover">
                <span className="ficon" aria-hidden="true">
                  <v.icon />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
            <li className="tile t-full">
              <h3>Working across time zones</h3>
              <p>Our team works on India Standard Time (UTC+5:30), with clients in India, the US, the UK and the UAE.</p>
              <div className="vis">
                <ZoneClocks />
              </div>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
