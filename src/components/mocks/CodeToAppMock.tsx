import { IoBagHandle, IoBatteryFull, IoCellular, IoHome, IoSearch, IoWifi } from "react-icons/io5";
import LoopOnView from "@/components/mocks/LoopOnView";

// Token classes: k keyword, s string, c comment, t component. "" is plain text.
const LINES: [string, string][][] = [
  [["c", "// app/page.tsx"]],
  [["k", "export const"], ["", " metadata = {"]],
  [["", "  title: "], ["s", '"Fresh bakes daily"'], ["", ","]],
  [["", "}"]],
  [],
  [["k", "export default function"], ["", " "], ["t", "Home"], ["", "() {"]],
  [["", "  "], ["k", "return"], ["", " <"], ["t", "Menu"], ["", " items={today} />"]],
  [["", "}"]],
];

const APP_ITEMS = ["Sourdough", "Croissants", "Custom cakes"];

// Typing timeline (ms): each line types at CHAR_MS per character, LINE_GAP apart.
const CHAR_MS = 45;
const LINE_GAP = 260;
const TITLE_LINE = 2; // the metadata title line puts the screen title on the phone
const HOLD = 5000;

const lens = LINES.map((tokens) => tokens.reduce((n, [, text]) => n + text.length, 0));
const starts = lens.map((_, i) => lens.slice(0, i).reduce((t, len) => t + len * CHAR_MS + LINE_GAP, 300));
const ends = lens.map((len, i) => starts[i] + len * CHAR_MS);
// Once the code is done (with <Menu items={today} />), the menu cards drop in one by one.
const cardAt = (i: number) => ends[ends.length - 1] + 400 + i * 550;
const barAt = cardAt(APP_ITEMS.length - 1) + 500;
const CYCLE = barAt + HOLD;

const ms = (n: number) => `${n}ms`;
const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

/**
 * Code typing out, and the phone app filling in as each line lands. Loops
 * while on screen, hovered or not. The phone is laid out in iPhone 17 points
 * (402 wide, see .appsc). Text is drawn from data-t (not page text).
 */
function CodeToApp() {
  return (
    <LoopOnView className="c2a" cycleMs={CYCLE} label="code demo">
      <div className="code" aria-hidden="true">
        {LINES.map((tokens, n) => (
          <span key={n} className="ln" style={vars({ "--len": lens[n], "--char": ms(CHAR_MS), "--d": ms(starts[n]) })}>
            {tokens.map(([cls, text], k) => (
              <span key={k} className={cls || undefined} data-t={text} />
            ))}
          </span>
        ))}
      </div>
      <div className="appph" aria-hidden="true">
        <div className="appsc">
          <span className="sb">
            <span className="tm" data-t="9:41" />
            <span className="isl" />
            <span className="sig">
              <IoCellular />
              <IoWifi />
              <IoBatteryFull />
            </span>
          </span>
          <b data-t="Today’s menu" style={vars({ "--d": ms(ends[TITLE_LINE] + 80) })} />
          {APP_ITEMS.map((item, i) => (
            <div key={item} className="it" style={vars({ "--d": ms(cardAt(i)) })}>
              <i />
              <span data-t={item} />
            </div>
          ))}
          <div className="bar" style={vars({ "--d": ms(barAt) })}>
            <i>
              <IoHome />
            </i>
            <i>
              <IoSearch />
            </i>
            <i>
              <IoBagHandle />
            </i>
          </div>
          <span className="hm" />
        </div>
      </div>
      <p className="note">Illustration</p>
    </LoopOnView>
  );
}

/** Build tab mock. With `solo`, it is shown on its own (service pages) instead of inside the home tabs. */
export default function CodeToAppMock({ solo }: { solo?: boolean }) {
  return (
    <div className={solo ? "mock solo" : "mock"}>
      <CodeToApp />
    </div>
  );
}
