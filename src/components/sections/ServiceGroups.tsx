import Image from "next/image";
import { ServiceRows } from "@/components/ServiceRow";
import { SERVICE_GROUPS, servicesInGroup, type ServiceGroupKey } from "@/data/service-list";

const ILLUSTRATIONS: Record<ServiceGroupKey, { src: string; alt: string }> = {
  build: {
    src: "/images/home/web-development-team-ahmedabad.webp",
    alt: "Zentric Technologies web development team at work in Ahmedabad",
  },
  manage: {
    src: "/images/aboutus/team-planning-website-project.webp",
    alt: "Zentric Technologies team planning a website project",
  },
  grow: {
    src: "/images/aboutus/digital-marketing-results.webp",
    alt: "Digital marketing results shown on an analytics dashboard",
  },
};

/** Services hub: Build, Manage, Grow rows with alternating illustrations. */
export default function ServiceGroups() {
  return (
    <section className="band pt-0!" aria-label="Service groups">
      <div className="wrap">
        {SERVICE_GROUPS.map((g, i) => {
          const ill = ILLUSTRATIONS[g.key];
          return (
            <section key={g.key} id={g.key} className={`group${i % 2 ? " flip" : ""}`} aria-labelledby={`g-${g.key}`}>
              <div>
                <h2 id={`g-${g.key}`}>{g.name}</h2>
                <p className="group-text">{g.text}</p>
                <ServiceRows services={servicesInGroup(g.key)} />
              </div>
              <div className="gvis ill aspect-[1.25/1]">
                <Image
                  src={ill.src}
                  alt={ill.alt}
                  fill
                  sizes="(max-width: 760px) 92vw, (max-width: 1280px) 52vw, 660px"
                />
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
