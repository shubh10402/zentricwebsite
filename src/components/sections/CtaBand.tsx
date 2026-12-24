import { PiClockFill, PiPhoneFill, PiWhatsappLogoFill } from "react-icons/pi";
import { PlanButton } from "@/components/ui/Button";
import { SITE } from "@/lib/site";

type Props = { title?: string };

/** Closing call to action on an ink band, with three contact cards. */
export default function CtaBand({ title = "Have a project in mind? Let’s plan it." }: Props) {
  return (
    <section className="dark-band cta" aria-labelledby="h-cta">
      <svg className="cta-rings" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <circle cx="50" cy="50" r="49" />
        <circle cx="50" cy="50" r="38" />
        <circle cx="50" cy="50" r="27" />
      </svg>
      <div className="wrap cta-in">
        <div>
          <h2 id="h-cta">{title}</h2>
          <p className="lede">
            Send a few lines about what you need. We will come back with questions, ideas and a written scope and
            price.
          </p>
          <div className="acts">
            <PlanButton />
          </div>
        </div>
        <div className="cta-c">
          <a className="cta-card" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
            <div>
              <small>WhatsApp</small>
              <b>Chat with us</b>
            </div>
            <PiWhatsappLogoFill aria-hidden="true" />
          </a>
          <a className="cta-card" href={SITE.phoneHref}>
            <div>
              <small>Phone</small>
              <b>{SITE.phoneDisplay}</b>
            </div>
            <PiPhoneFill aria-hidden="true" />
          </a>
          <div className="cta-card">
            <div>
              <small>Reply time</small>
              <b>Within 24 hours</b>
            </div>
            <PiClockFill aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
