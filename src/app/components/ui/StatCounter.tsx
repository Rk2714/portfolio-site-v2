"use client";

import { useEffect, useRef } from "react";

// Count-up with requestAnimationFrame instead of GSAP, so this small
// component does not pull the animation library into the initial bundle.
export default function StatCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const number = ref.current;
    if (!number) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const duration = 1200;
      let startTime: number | undefined;
      const tick = (time: number) => {
        startTime ??= time;
        const progress = Math.min((time - startTime) / duration, 1);
        const eased = 1 - (1 - progress) ** 2; // power2.out
        number.textContent = String(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      number.textContent = "0";
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    observer.observe(number);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      number.textContent = String(value);
    };
  }, [value]);

  return <><span className="sr-only">{value}</span><span ref={ref} aria-hidden="true" className="refresh-stat__number">{value}</span></>;
}
