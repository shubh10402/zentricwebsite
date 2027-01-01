"use client";

import { ArrowDown } from "lucide-react";
import { useScrollTo } from "@/components/layout/MotionProvider";
import { SERVICE_GROUPS, type ServiceGroupKey } from "@/data/service-list";

const IN_SHORT: Record<ServiceGroupKey, string> = {
  build: "Websites, web apps and mobile apps",
  manage: "WordPress, online stores and site care",
  grow: "SEO, Google Ads and social media",
};

/** Services hero: one card that jumps to the Build, Manage and Grow groups below. */
export default function GroupJump() {
  const scrollTo = useScrollTo();
  const jump = (e: React.MouseEvent, key: ServiceGroupKey) => {
    const group = document.getElementById(key);
    if (!group || e.metaKey || e.ctrlKey || e.shiftKey) return; // new tab or window: leave it to the browser
    e.preventDefault();
    history.replaceState(null, "", `#${key}`);
    scrollTo(group);
    // Keyboard and screen reader users continue from the group, as with a normal link.
    const heading = group.querySelector("h2");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  };
  return (
    <nav className="jump" aria-label="Jump to a group of services">
      <ul>
        {SERVICE_GROUPS.map((g) => (
          <li key={g.key}>
            <a href={`#${g.key}`} onClick={(e) => jump(e, g.key)}>
              <div>
                <b>{g.name}</b>
                <span>{IN_SHORT[g.key]}</span>
              </div>
              <i aria-hidden="true">
                <ArrowDown />
              </i>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
