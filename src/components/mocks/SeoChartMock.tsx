import CountUp from "@/components/mocks/CountUp";
import ReadyOnView from "@/components/mocks/ReadyOnView";

// Neutral sample keywords (not real results). Drawn from data-t, so not page text.
// Positions count down to where they rank now; gains count up.
const KEYWORDS: { kw: string; from: number; pos: number; gain: number }[] = [
  { kw: "web design company", from: 9, pos: 3, gain: 6 },
  { kw: "website development company", from: 14, pos: 5, gain: 9 },
  { kw: "seo for small business", from: 8, pos: 4, gain: 4 },
];

const LINE = "M0 150 C60 146 90 140 130 132 S210 120 250 110 330 100 370 80 450 64 490 44 560 26 600 18";

function SeoChart() {
  return (
    <>
      <div aria-hidden="true">
        <div className="seo-top">
          <strong data-t="Organic visitors" />
          <span data-t="Last 6 months" />
        </div>
        <div className="seo-big">
          <CountUp as="strong" from={3200} to={12480} ms={1500} />
          <CountUp className="up" from={0} to={38} prefix="+" suffix="%" ms={1500} />
        </div>
        <svg className="chart" viewBox="0 0 600 170" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="seo-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8B98FF" stopOpacity=".35" />
              <stop offset="1" stopColor="#8B98FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="a" fill="url(#seo-area)" d={`${LINE} V170 H0Z`} />
          <path className="l" pathLength={900} d={LINE} />
        </svg>
        <table className="kw">
          <tbody>
            {KEYWORDS.map((k, i) => (
              <tr key={k.kw}>
                <td data-t={k.kw} />
                <CountUp as="td" from={k.from} to={k.pos} prefix="#" delay={350 + i * 120} ms={1100} />
                <CountUp as="td" className="up" from={0} to={k.gain} prefix="▲ " delay={350 + i * 120} ms={1100} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">Sample data</p>
    </>
  );
}

/** Grow tab mock: a chart that draws itself. With `solo`, it animates when scrolled into view. */
export default function SeoChartMock({ solo }: { solo?: boolean }) {
  if (solo) {
    return (
      <ReadyOnView className="mock solo">
        <SeoChart />
      </ReadyOnView>
    );
  }
  return (
    <div className="mock">
      <SeoChart />
    </div>
  );
}
