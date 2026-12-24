import SectionHead from "@/components/ui/SectionHead";
import TechChips from "@/components/ui/TechChips";
import type { TechKey } from "@/data/tech";

const GROUPS: { title: string; items: TechKey[] }[] = [
  { title: "Web", items: ["nextjs", "react", "typescript", "tailwind", "node"] },
  { title: "Mobile", items: ["reactNative", "flutter", "expo", "kotlin", "swift"] },
  { title: "CMS and ecommerce", items: ["wordpress", "woocommerce", "shopify", "strapi"] },
  { title: "Data and backend", items: ["postgresql", "mongodb", "firebase", "supabase", "redis"] },
  { title: "Cloud and hosting", items: ["aws", "googleCloud", "vercel", "netlify", "cloudflare"] },
  { title: "Marketing", items: ["analytics", "searchConsole", "tagManager", "googleAds", "meta"] },
];

/** Six technology tiles with logo chips. On hover a thin light travels along the tile's border (`.glow`). */
export default function TechGrid() {
  return (
    <section className="band" aria-labelledby="h-tech">
      <div className="wrap">
        <SectionHead
          id="h-tech"
          title="Technologies we work with"
          lede="Proven frameworks and platforms with long-term support, chosen per project for speed, security and the way your team works."
        />
        <div className="grid-f">
          {GROUPS.map((g) => (
            <div key={g.title} className="tile">
              <span className="glow" aria-hidden="true">
                <i />
              </span>
              <h3>{g.title}</h3>
              <TechChips items={g.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
