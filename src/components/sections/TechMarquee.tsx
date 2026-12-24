import { TECH } from "@/data/tech";

// Every unique logo in TECH (React Native shares React's logo, so it is skipped).
const LOGOS = Object.values(TECH).filter((t, i, all) => all.findIndex((x) => x.icon === t.icon) === i);

function LogoList({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined}>
      {LOGOS.map((t) => (
        <li key={t.icon}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.icon} alt="" width={24} height={24} loading="lazy" decoding="async" />
          {t.name}
        </li>
      ))}
    </ul>
  );
}

/** Looping logo strip (CSS only). The list is rendered twice; the copy is aria-hidden. */
export default function TechMarquee() {
  return (
    <div className="marq" role="region" aria-label="Technologies we work with">
      <div className="marq-t">
        <LogoList />
        <LogoList hidden />
      </div>
    </div>
  );
}
