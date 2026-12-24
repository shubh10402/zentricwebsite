"use client";

import { useState } from "react";
import { Check, Pause, Play, Plus } from "lucide-react";
import { Badge, Bar, Button, Collapse, Phone, Roll, Spinner, Stage, StillContext, Text, Toast, Window, type Act } from "@/components/stageshow/kit";
import { useReducedMotion } from "@/components/stageshow/kit/reduced-motion";
import "./cms-demo.css";

/**
 * Manage tab demo (Stageshow, device pair). A content system on the left,
 * the shop's site on a phone straddling its edge. The cursor adds a page,
 * types its name and publishes it: the row goes Live, the system confirms,
 * and the page lands at the top of the site on the phone. The loop removes
 * what it added in one motion. Reduced motion, and Pause, show the finished
 * frame (the poster).
 */

const TITLE = "Diwali gift boxes";

type Pub = "draft" | "busy" | "live";
type S = { row: boolean; title: string; typing: boolean; pub: Pub; toast: boolean; landed: boolean };

/** Where the cursor rests between loops: empty sidebar (wide), empty rows (compact). */
const REST = { wide: { x: 84, y: 330 }, compact: { x: 62, y: 268 } };

const START: S = { row: false, title: "", typing: false, pub: "draft", toast: false, landed: false };
const POSTER: S = { row: true, title: TITLE, typing: false, pub: "live", toast: true, landed: true };

/** Placeholder rows already in the system: widths vary row to row. */
const ROWS = [74, 58, 86, 64, 70];
/** The site's existing products on the phone, as filler. */
const ITEMS = [
  { tone: "#e9e1d6", w: 118 },
  { tone: "#dfe4dc", w: 96 },
  { tone: "#e4dfe9", w: 132 },
];

async function script(a: Act<S>) {
  await a.wait(400);
  await a.click({ at: "new", x: 0.78, y: 0.62 });
  await a.set({ row: true, typing: true });
  await a.wait(420);
  await a.type("title", TITLE, { interval: 42 });
  await a.wait(220);
  await a.set({ typing: false });
  await a.click({ at: "publish", x: 0.8, y: 0.62 });
  await a.set({ pub: "busy" });
  await a.wait(950);
  await a.set({ pub: "live", toast: true });
  await a.wait(380);
  await a.set({ landed: true });
  // Out of the way of the result, back where it started.
  await a.move(REST);
  await a.wait(2400);
  // What the loop added leaves as one thing: the toast, then the row and the card together.
  await a.set({ toast: false });
  await a.wait(70);
  await a.set({ row: false, landed: false });
  await a.wait(650);
  await a.snap({ title: "", pub: "draft" });
  await a.wait(100);
}

function Scene({ s, compact }: { s: S; compact: boolean }) {
  const label = s.pub === "draft" ? "Publish" : s.pub === "busy" ? "Publishing" : "View page";
  // Only the pending state carries an icon, so the slot opens and closes rather than swapping glyphs.
  const icon = s.pub === "busy" ? <Spinner size={12} /> : undefined;
  return (
    <>
      <Window
        className="cd-window"
        title="Pages"
        sidebarWidth={compact ? undefined : 112}
        sidebar={
          compact ? undefined : (
            <div className="cd-side">
              {[46, 58, 40, 52, 36].map((w, i) => (
                <div key={i} className="cd-nav" data-active={i === 0 || undefined}>
                  <Bar w={10} h={10} r={3} tone={i === 0 ? 4 : 2} />
                  <Bar w={w} h={5} tone={i === 0 ? 4 : 2} />
                </div>
              ))}
            </div>
          )
        }
        toolbar={
          <Button variant="primary" size="small" icon={<Plus size={12} strokeWidth={2.4} />} data-target="new">
            New page
          </Button>
        }
      >
        <div className="cd-main">
          <div className="cd-list">
            <Collapse open={s.row}>
              <div className="cd-row cd-row-new">
                <span className="cd-title" data-typing={s.typing || undefined}>
                  {s.title}
                  {s.typing && <i className="cd-caret" />}
                </span>
                <Badge tone={s.pub === "live" ? "success" : "warning"} data-target="status">
                  <Roll variant="fade">{s.pub === "live" ? "Live" : "Draft"}</Roll>
                </Badge>
                <Button
                  variant={s.pub === "draft" ? "primary" : "secondary"}
                  size="small"
                  icon={icon}
                  data-target="publish"
                  className="cd-pub"
                >
                  {label}
                </Button>
              </div>
            </Collapse>
            {ROWS.map((w, i) => (
              <div key={i} className="cd-row">
                <Bar w={w * 1.4} h={6} tone={3} />
                <Bar w={34} h={14} r={7} tone={2} />
              </div>
            ))}
          </div>
          <Toast show={s.toast} className="cd-toast" icon={<Check size={13} strokeWidth={2.4} />}>
            Just published
          </Toast>
        </div>
      </Window>

      <Phone width={compact ? 220 : 232} frame="pro" className="cd-phone">
        <div className="cd-site">
          <div className="cd-head">
            <Bar w={112} h={12} r={6} tone={4} />
            <Bar w={26} h={18} r={5} tone={2} />
          </div>
          <Text className="cd-kicker">New this week</Text>
          <Collapse open={s.landed} reveal="drop">
            <div className="cd-card cd-new">
              <span className="cd-thumb cd-thumb-new" />
              <span className="cd-card-t">
                <b>{TITLE}</b>
                <Bar w={64} h={10} r={5} tone={3} />
              </span>
            </div>
          </Collapse>
          {ITEMS.map((it, i) => (
            <div key={i} className="cd-card">
              <span className="cd-thumb" style={{ background: it.tone }} />
              <span className="cd-card-t">
                <Bar w={it.w} h={12} r={6} tone={3} />
                <Bar w={60} h={10} r={5} tone={2} />
              </span>
            </div>
          ))}
        </div>
      </Phone>
    </>
  );
}

export default function CmsDemo() {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  return (
    <div className="cms-demo">
      <p className="sr-only">
        Illustration: in a content system, a new page called {TITLE} is added and published, and a moment later it
        appears on the shop&apos;s website on a phone.
      </p>
      <div className="cd-art" aria-hidden="true">
        {/* Paused shows the finished frame, the same as reduced motion. */}
        <StillContext.Provider value={paused}>
          <Stage
            width={630}
            height={480}
            compact={{ below: 480, width: 358, height: 340 }}
            initial={START}
            poster={POSTER}
            script={script}
            theme="dark"
            accent="#8b98ff"
            fill
            tokens={{ "--ss-font": "var(--font-sans)" }}
            cursor={{ at: REST }}
            className="cd-stage"
          >
            {(s, _rect, layout) => <Scene s={s} compact={layout === "compact"} />}
          </Stage>
        </StillContext.Provider>
      </div>
      {!reduced && (
        <button
          type="button"
          className="loop-ctl"
          aria-label={paused ? "Play CMS demo" : "Pause CMS demo"}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
