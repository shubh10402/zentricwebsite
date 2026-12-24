import { Check } from "lucide-react";
import LoopOnView from "@/components/mocks/LoopOnView";
import ZoneClocks from "@/components/sections/ZoneClocks";
import RiseList from "@/components/ui/RiseList";
import SectionHead from "@/components/ui/SectionHead";
import { TECH } from "@/data/tech";

const NODES = [
  { label: "Design", x: 40, y: 48, path: "M260 150 C200 150 170 70 110 70" },
  {
    label: "Development",
    x: 350,
    y: 48,
    path: "M260 150 C320 150 350 70 410 70",
  },
  { label: "SEO", x: 40, y: 208, path: "M260 150 C200 150 170 230 110 230" },
  { label: "Ads", x: 350, y: 208, path: "M260 150 C320 150 350 230 410 230" },
];

/** ZT hub with four team nodes; accent pulses travel the connectors (SMIL, hidden with reduced motion). */
function HubDiagram() {
  return (
    <svg
      className="hub vis"
      viewBox="0 0 520 300"
      aria-hidden="true"
      focusable="false"
    >
      {NODES.map((n, i) => (
        <path key={n.label} id={`hub-l${i}`} className="ln" d={n.path} />
      ))}
      {NODES.map((n, i) => (
        <circle key={n.label} className="pulse" r="4">
          <animateMotion
            dur="2.6s"
            begin={`${i * 0.6}s`}
            repeatCount="indefinite"
          >
            <mpath href={`#hub-l${i}`} />
          </animateMotion>
        </circle>
      ))}
      {NODES.map((n) => (
        <g key={n.label} className="nd">
          <rect x={n.x} y={n.y} width="130" height="44" rx="22" />
          <text x={n.x + 65} y={n.y + 27} textAnchor="middle">
            {n.label}
          </text>
        </g>
      ))}
      <circle cx="260" cy="150" r="44" fill="#EDEDE8" />
      <image
        href="/images/brand/zt-mark.svg"
        x="226"
        y="116"
        width="68"
        height="68"
      />
    </svg>
  );
}

const STACK = [
  TECH.nextjs,
  TECH.react,
  TECH.flutter,
  TECH.wordpress,
  TECH.shopify,
];
const SUPPORT = [
  "Updates",
  "Backups",
  "Security checks",
  "Fixes and new features",
];

/** Why us: 12-cell bento (fills 4, 2 and 1 columns with no gaps). */
export default function WhyBento() {
  return (
    <section className="band" aria-labelledby="h-why">
      <div className="wrap">
        <SectionHead
          id="h-why"
          title="Why businesses choose Zentric Technologies"
          lede="What you can expect on every project, whatever its size."
          flush
        />
        <RiseList className="bento">
          <li className="tile tile-hover t-hub">
            <h3>One team from build to marketing</h3>
            <p>
              Design, development, SEO and ads sit with the same people, so the
              site and the campaigns are planned together.
            </p>
            <HubDiagram />
          </li>
          <li className="tile tile-hover">
            <h3>Scope and price in writing</h3>
            <p>
              After the free consultation you get a written quote, agreed before
              work starts.
            </p>
            <div className="vis doc" aria-hidden="true">
              <i />
              <i />
              <i />
              <b data-stamp>Agreed</b>
            </div>
          </li>
          <li className="tile tile-hover">
            <h3>Technology picked for the job</h3>
            <p>
              Next.js, React Native and Flutter for new builds; WordPress and
              Shopify for familiar dashboards.
            </p>
            <div className="vis logos" aria-hidden="true">
              {STACK.map((t) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={t.icon}
                  src={t.icon}
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </li>
          <li className="tile tile-hover t-wide">
            <h3>Working across time zones</h3>
            <p>
              Our team works on India Standard Time, with clients in India, the
              US, the UK and the UAE.
            </p>
            <div className="vis">
              <ZoneClocks />
            </div>
          </li>
          <li className="tile tile-hover t-wide">
            <h3>Support after launch</h3>
            <p>Maintenance for sites we built and sites built by others.</p>
            <ul className="vis checks">
              {SUPPORT.map((s) => (
                <li key={s}>
                  <Check aria-hidden="true" strokeWidth={3} />
                  {s}
                </li>
              ))}
            </ul>
          </li>
          <li className="tile tile-hover t-wide">
            <h3>We reply within 24 hours</h3>
            {/* A looping chat: the message is sent, we type, the reply lands. Words are drawn from data-t, so not page text. */}
            <LoopOnView className="vis" cycleMs={11000} label="chat demo" holdOnHover>
              <div className="bub" aria-hidden="true">
                <div className="msg me">
                  <span data-t="Hi, we need a new website." />
                </div>
                <div className="typing">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="msg them">
                  <span data-t="Happy to help. What should it do for you?" />
                </div>
              </div>
            </LoopOnView>
          </li>
        </RiseList>
      </div>
    </section>
  );
}
