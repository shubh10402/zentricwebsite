import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SITE } from "@/lib/site";

type Variant = "p" | "s" | "light";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  /** Adds the 16px arrow after the label. */
  arrow?: boolean;
  className?: string;
};

const isExternal = (href: string) => /^https?:\/\//.test(href);
const isProtocol = (href: string) => /^(tel|mailto):/.test(href);

/** Pill button rendered as a link. Text is a verb + object ("Plan your project"). */
export function ButtonLink({ href, children, variant = "p", arrow = false, className = "" }: Props) {
  const cls = `btn btn-${variant} ${className}`.trim();
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden="true" />}
    </>
  );
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  }
  if (isProtocol(href)) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

/** "Plan your project" primary button: the main call to action everywhere. */
export function PlanButton({ label = "Plan your project", className }: { label?: string; className?: string }) {
  return (
    <ButtonLink href="/contact" arrow className={className}>
      {label}
    </ButtonLink>
  );
}

/** Secondary "Chat on WhatsApp" button. */
export function WhatsAppButton({ label = "Chat on WhatsApp" }: { label?: string }) {
  return (
    <ButtonLink href={SITE.whatsapp} variant="s">
      <WhatsAppIcon className="wa-ico h-[18px] w-[18px]" />
      {label}
    </ButtonLink>
  );
}
