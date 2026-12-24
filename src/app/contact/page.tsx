import { Mail, Phone } from "lucide-react";
import PageHero from "@/components/hero/PageHero";
import JsonLd from "@/components/JsonLd";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import ProjectPlanner from "@/components/sections/ProjectPlanner";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

const description =
  "Call +91 99259 90550 or send your project details. Zentric Technologies replies within 24 hours with a free consultation and quote.";

export const metadata = pageMetadata({
  title: "Contact Us – Get a Free Website Quote",
  description,
  path: "/contact",
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function ContactPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("ContactPage", "Contact Zentric Technologies", "/contact", description)} />
      <PageHero
        breadcrumbs={[{ name: "Contact", path: "/contact" }]}
        title="Contact Zentric Technologies"
        lede={`Tell us what you want to build or improve. We reply within 24 hours, and the first consultation and quote are free.`}
      />

      <section className="band tint-band" aria-labelledby="h-plan">
        <div className="wrap">
          <ProjectPlanner
            headingId="h-plan"
            title="Plan your project"
            lede="Choose what you need and how to reach you. Your brief builds as you go; send it to us here or continue on WhatsApp."
          />
        </div>
      </section>

      <section className="band" aria-labelledby="h-direct">
        <div className="wrap">
          <h2 id="h-direct" className="mb-7">
            Prefer to talk?
          </h2>
          <ul className="grid-f">
            <li>
              <a className="tile h-full" href={SITE.whatsapp} {...ext}>
                <span className="ficon" aria-hidden="true">
                  <WhatsAppIcon className="h-[22px] w-[22px]" />
                </span>
                <h3>WhatsApp</h3>
                <p>Chat with us</p>
              </a>
            </li>
            <li>
              <a className="tile h-full" href={SITE.phoneHref}>
                <span className="ficon" aria-hidden="true">
                  <Phone />
                </span>
                <h3>Phone</h3>
                <p>{SITE.phoneDisplay}</p>
              </a>
            </li>
            <li>
              <a className="tile h-full" href={`mailto:${SITE.email}`}>
                <span className="ficon" aria-hidden="true">
                  <Mail />
                </span>
                <h3>Email</h3>
                <p className="[overflow-wrap:anywhere]">{SITE.email}</p>
              </a>
            </li>
          </ul>
          <p className="note mt-[18px] text-[0.92rem]!">
            {SITE.locationLine} Follow us on{" "}
            <a href={SITE.social.linkedin} {...ext} className="underline underline-offset-2 hover:text-acc">
              LinkedIn
            </a>
            ,{" "}
            <a href={SITE.social.instagram} {...ext} className="underline underline-offset-2 hover:text-acc">
              Instagram
            </a>{" "}
            and{" "}
            <a href={SITE.social.x} {...ext} className="underline underline-offset-2 hover:text-acc">
              X
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
