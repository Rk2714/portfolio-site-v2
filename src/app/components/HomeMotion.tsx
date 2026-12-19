"use client";

import { useEffect, useRef, type ReactNode } from "react";

// GSAP / ScrollTrigger are loaded lazily after the page becomes idle so
// they stay out of the initial bundle and do not block first paint / LCP.
// Lenis smooth scroll and the [data-reveal] scroll animation are owned by
// SiteMotion (layout) for the whole site; this component only runs the
// top-page-only animation (chart bars, flow line, hero portrait).
// The hero entrance itself is a CSS animation (see homepage-refresh.css).
export default function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !root.current) return;

      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        const portrait = root.current?.querySelector("[data-hero-portrait]");
        if (portrait) {
          gsap.fromTo(portrait, { y: 0 }, {
            y: 12,
            ease: "none",
            scrollTrigger: { trigger: portrait.parentElement, start: "top top", end: "bottom top", scrub: true },
          });
        }

        gsap.utils.toArray<HTMLElement>("[data-chart-bar]").forEach((bar) => {
          gsap.from(bar, {
            scaleX: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: { trigger: bar, start: "top 92%", once: true },
          });
        });

        const flowLine = root.current?.querySelector<SVGPathElement>("[data-flow-line]");
        if (flowLine) {
          const length = flowLine.getTotalLength();
          gsap.fromTo(flowLine,
            { strokeDasharray: length, strokeDashoffset: length },
            {
              strokeDashoffset: 0,
              duration: 1,
              ease: "power2.out",
              scrollTrigger: { trigger: flowLine, start: "top 88%", once: true },
            });
          gsap.from("[data-flow-node]", {
            opacity: 0,
            y: 10,
            stagger: 0.18,
            duration: 0.45,
            ease: "power2.out",
            scrollTrigger: { trigger: flowLine, start: "top 88%", once: true },
          });
        }
      }, root);

      cleanup = () => {
        context.revert();
      };
    };

    // No idle timeout: wait for a genuinely idle moment so the animation
    // library never competes with first paint / LCP on slow devices.
    const useIdle = typeof window.requestIdleCallback === "function";
    const idleId = useIdle
      ? window.requestIdleCallback(() => { void start(); })
      : window.setTimeout(() => { void start(); }, 1200);

    return () => {
      cancelled = true;
      if (useIdle) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      cleanup?.();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
