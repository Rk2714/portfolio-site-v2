"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

// Lenis smooth scroll + GSAP scroll reveal for the whole site, so every page
// feels like the top page. Loaded lazily after idle so the libraries stay out
// of the initial bundle. Home-only animation (chart bars, flow line, hero
// portrait) stays in HomeMotion; this component owns Lenis and [data-reveal]
// and must be the only place that creates a Lenis instance.
export default function SiteMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const revealRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] =
        await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ lerp: 0.1, anchors: true });
      let frame = 0;
      const raf = (time: number) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
      lenis.on("scroll", ScrollTrigger.update);

      const reveal = () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          // Skip elements already on screen when the code arrives, and ones
          // already animated, so visible content never flashes out and back in.
          if (element.getBoundingClientRect().top < window.innerHeight * 0.94) return;
          if (element.dataset.revealed === "true") return;
          element.dataset.revealed = "true";
          gsap.from(element, {
            opacity: 0,
            y: 16,
            duration: 0.48,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 94%", once: true },
          });
        });
        ScrollTrigger.refresh();
      };
      revealRef.current = reveal;
      reveal();

      cleanup = () => {
        cancelAnimationFrame(frame);
        lenis.destroy();
        revealRef.current = null;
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

  // App Router navigation does not reload the page, so re-scan for
  // [data-reveal] elements on the new page (after it has rendered).
  useEffect(() => {
    if (!revealRef.current) return;
    const timer = window.setTimeout(() => { revealRef.current?.(); }, 60);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}
