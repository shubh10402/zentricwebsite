/**
 * The process deck's motion, as plain numbers (ProcessPinned applies them).
 * `d` is a card's distance from the top of the pile in steps: 0 is on top,
 * 1 is next, -0.5 is halfway through lifting away.
 */

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export type CardStyle = { transform: string; opacity: number; words: number; dim: number };

/**
 * A card lifting away (d < 0) rises up-left and turns. Its words fade first,
 * over the first 35% of the step, while the card stays solid, so nothing
 * shows through it onto the card coming forward; only once it has lifted
 * clear (the last 30%) does the card itself fade. Cards waiting in the pile
 * sit 22px lower and 5% smaller per place, under a darkening veil (dim).
 */
export function cardStyle(d: number): CardStyle {
  if (d < 0) {
    const t = Math.min(1, -d);
    const e = 1 - (1 - t) * (1 - t);
    return {
      transform: `translate(${(-9 * e).toFixed(2)}%, ${(-118 * e).toFixed(2)}%) rotate(${(-8 * e).toFixed(2)}deg)`,
      opacity: t <= 0.7 ? 1 : clamp01(1 - (t - 0.7) / 0.3),
      words: clamp01(1 - t / 0.35),
      dim: 0,
    };
  }
  const k = Math.min(d, 3);
  return {
    transform: `translateY(${(k * 22).toFixed(2)}px) scale(${(1 - k * 0.05).toFixed(4)})`,
    opacity: d <= 2 ? 1 : clamp01(3 - d),
    words: 1,
    dim: Math.min(1, k * 0.34),
  };
}

export type ProgressState = { active: number; dotsOn: number; fill: number };

/**
 * The step list beside the deck at scroll position `pos` (0..n). The current
 * step and its dot switch halfway through a handoff, when the next card is
 * mostly forward; the line travels to that dot over the step's 10–50% so it
 * arrives as the dot lights, and at rest ends exactly on the current dot.
 */
export function progressState(pos: number, n: number): ProgressState {
  const p = Math.min(n, Math.max(0, pos));
  const active = Math.min(n, Math.round(p));
  const base = Math.min(n, Math.floor(p + 1e-9));
  const seg = clamp01((p - base - 0.1) / 0.4);
  const eased = seg * seg * (3 - 2 * seg);
  return { active, dotsOn: active + 1, fill: Math.min(1, (base + eased) / n) };
}
