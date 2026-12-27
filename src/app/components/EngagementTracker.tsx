"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getPageType, trackEvent } from "../../lib/analytics";

const TIME_MILESTONES = [15, 30, 60, 120] as const;
const SCROLL_MILESTONES = [50, 75, 100] as const;

export default function EngagementTracker() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    const pageType = getPageType(pathname);
    const firedTimes = new Set<number>();
    const firedScrolls = new Set<number>();
    let visibleSeconds = 0;

    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      visibleSeconds += 1;
      for (const sec of TIME_MILESTONES) {
        if (visibleSeconds >= sec && !firedTimes.has(sec)) {
          firedTimes.add(sec);
          trackEvent("engagement_time", {
            page_type: pageType,
            page_path: pathname,
            category: `${sec}s`,
          });
        }
      }
      if (firedTimes.size === TIME_MILESTONES.length) {
        window.clearInterval(timer);
      }
    }, 1000);

    const checkScroll = () => {
      const docHeight = document.documentElement.scrollHeight;
      const viewHeight = window.innerHeight;
      if (docHeight <= viewHeight) return;

      const percent = ((window.scrollY + viewHeight) / docHeight) * 100;
      for (const pct of SCROLL_MILESTONES) {
        if (percent >= pct && !firedScrolls.has(pct)) {
          firedScrolls.add(pct);
          trackEvent("scroll_depth", {
            page_type: pageType,
            page_path: pathname,
            category: `${pct}%`,
          });
        }
      }
    };

    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", checkScroll);
    };
  }, [pathname]);

  return null;
}
