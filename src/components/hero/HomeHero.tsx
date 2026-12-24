import { Check } from "lucide-react";
import BuildStage from "@/components/hero/BuildStage";
import ScrollToButton from "@/components/hero/ScrollToButton";
import { PlanButton } from "@/components/ui/Button";

const TRUST = ["Free consultation and quote", "Reply within 24 hours", "Support after launch"];

/** Home hero. The H1 and lede render with no entrance animation (protects LCP). */
export default function HomeHero() {
  return (
    <section className="hero" aria-labelledby="h-home">
      <div className="wrap hero-in">
        <div>
          <h1 id="h-home">Website &amp; app development company in Ahmedabad</h1>
          <p className="lede">
            We design and build fast websites and mobile apps, then run the SEO and ads that bring them customers.
            One team, from the first wireframe to the first enquiry.
          </p>
          <div className="acts">
            <PlanButton />
            <ScrollToButton target="services-tabs">See what we build</ScrollToButton>
          </div>
          <ul className="trust">
            {TRUST.map((t) => (
              <li key={t}>
                <Check aria-hidden="true" strokeWidth={3} />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-vis">
          <BuildStage alternate />
        </div>
      </div>
    </section>
  );
}
