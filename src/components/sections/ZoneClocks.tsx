"use client";

import { useEffect, useState } from "react";

const ZONES = [
  // Our own clock says India: clients abroad read the country (and its time zone) faster than the city.
  { city: "India", tz: "Asia/Kolkata" },
  { city: "Dubai", tz: "Asia/Dubai" },
  { city: "London", tz: "Europe/London" },
  { city: "New York", tz: "America/New_York" },
];

const format = (tz: string) => {
  try {
    return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(new Date());
  } catch {
    return "--:--";
  }
};

/** Live local times. The server renders "--:--" and the client fills it in (no hydration mismatch). */
export default function ZoneClocks({ large }: { large?: boolean }) {
  const [times, setTimes] = useState<string[] | null>(null);

  useEffect(() => {
    const tick = () => setTimes(ZONES.map((z) => format(z.tz)));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <ul className={`zones${large ? " lg" : ""}`}>
      {ZONES.map((z, i) => (
        <li key={z.city}>
          <b>
            <time suppressHydrationWarning>{times?.[i] ?? "--:--"}</time>
          </b>
          <span>{z.city}</span>
        </li>
      ))}
    </ul>
  );
}
