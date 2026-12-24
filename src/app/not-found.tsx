import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { FEATURED_SERVICES } from "@/data/service-list";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="nf">
      <div className="wrap">
        <svg className="nf-ring" viewBox="355 -10 809 809" aria-hidden="true" focusable="false">
          <circle cx="759.55" cy="394.5" r="352" transform="rotate(-90 759.55 394.5)" pathLength={316} />
          <use href="/images/brand/zt-mark.svg#glyphs" />
        </svg>
        <p className="nf-404">404</p>
        <h1>This page does not exist</h1>
        <p className="lede mx-auto mt-4">
          The link may be old or mistyped. Try the homepage, or go straight to one of our services.
        </p>
        <div className="acts">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/services" variant="s" arrow>
            See all services
          </ButtonLink>
        </div>
        <ul className="chips">
          {FEATURED_SERVICES.map((s) => (
            <li key={s.slug} className="p-0!">
              <Link href={`/services/${s.slug}`} className="block px-[14px] py-[7px]">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
