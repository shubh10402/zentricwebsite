import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceSummary } from "@/data/service-list";

/** Card link to a service page: name, one line, and an arrow circle that fills on hover. */
export default function ServiceRow({ service }: { service: ServiceSummary }) {
  return (
    <li>
      <Link href={`/services/${service.slug}`} className="srow">
        <div>
          <b>{service.name}</b>
          <span>{service.short}</span>
        </div>
        <i aria-hidden="true">
          <ArrowUpRight />
        </i>
      </Link>
    </li>
  );
}

export function ServiceRows({ services, className = "slist" }: { services: ServiceSummary[]; className?: string }) {
  return (
    <ul className={className}>
      {services.map((s) => (
        <ServiceRow key={s.slug} service={s} />
      ))}
    </ul>
  );
}
