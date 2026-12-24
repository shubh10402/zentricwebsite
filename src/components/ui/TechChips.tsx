import { TECH, type Tech, type TechKey } from "@/data/tech";

/** Pill chips with a real logo and the technology name. Logos are decorative (alt=""). */
export default function TechChips({ items }: { items: (TechKey | Tech)[] }) {
  return (
    <ul className="chips">
      {items.map((item) => {
        const tech = typeof item === "string" ? TECH[item] : item;
        return (
          <li key={tech.name}>
            {/* Tiny SVG logos: a plain img avoids the image optimiser round trip. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={tech.icon} alt="" width={18} height={18} loading="lazy" decoding="async" />
            {tech.name}
          </li>
        );
      })}
    </ul>
  );
}
