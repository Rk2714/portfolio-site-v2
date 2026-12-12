"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    lenis.on("scroll", ScrollTrigger.update);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const heroLines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
      const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero-item]");
      const portrait = root.current?.querySelector("[data-hero-portrait]");

      gsap.timeline({ defaults: { ease: "power2.out", duration: 0.42 } })
        .from(heroLines, { opacity: 0, y: 8, stagger: 0.08 }, 0)
        .from(heroItems, { opacity: 0, y: 8, stagger: 0.05 }, 0.12);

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

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 16,
          duration: 0.48,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 94%", once: true },
        });
      });
    });
    return () => media.revert();
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}
