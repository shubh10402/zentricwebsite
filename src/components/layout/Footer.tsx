import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Brand from "@/components/layout/Brand";
import { InstagramIcon, LinkedInIcon, XIcon } from "@/components/SocialIcons";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SERVICE_LIST } from "@/data/service-list";
import { SITE } from "@/lib/site";

/** The five services most people come for; the rest are one click away on /services. */
const KEY_SERVICES = ["website-development", "mobile-app-development", "ecommerce-development", "seo", "digital-marketing"];

const COMPANY = [
  { href: "/aboutus", label: "About us" },
  { href: "/hire-developers", label: "Hire developers" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const SOCIAL = [
  { href: SITE.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: SITE.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: SITE.social.x, label: "X", Icon: XIcon },
  { href: SITE.whatsapp, label: "WhatsApp", Icon: WhatsAppIcon },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Footer() {
  const year = new Date().getFullYear();
  const services = KEY_SERVICES.map((slug) => SERVICE_LIST.find((s) => s.slug === slug)).filter((s) => s !== undefined);
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <Brand />
            <p className="foot-about">
              Websites, apps and digital marketing for growing businesses.
            </p>
            <ul className="foot-social">
              {SOCIAL.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} {...ext} aria-label={label}>
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="foot-all">
                  All services <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              {COMPANY.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="foot-contact">
            <h2>Get in touch</h2>
            <ul>
              <li>
                <a href={SITE.phoneHref}>
                  <Phone aria-hidden="true" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>
                  <Mail aria-hidden="true" />
                  <span className="[overflow-wrap:anywhere]">{SITE.email}</span>
                </a>
              </li>
              <li>
                <a href={SITE.whatsapp} {...ext}>
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </li>
              <li className="foot-loc">
                <MapPin aria-hidden="true" />
                {SITE.city}, {SITE.region}, India
              </li>
            </ul>
          </div>
        </div>
        {/* Decorative wordmark, drawn by CSS from data-t so it is not page text. */}
        <div className="foot-big" aria-hidden="true" data-t="Zentric Technologies" />
        <div className="foot-bottom">
          <p>© {year} Zentric Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
