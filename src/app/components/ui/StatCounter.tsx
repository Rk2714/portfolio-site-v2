"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function StatCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const number = ref.current;
    if (!number) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const count = { value: 0 };
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        number.textContent = "0";
        gsap.to(count, {
          value,
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => { number.textContent = String(Math.round(count.value)); },
        });
      }, { threshold: 0.5 });
      observer.observe(number);

      return () => {
        observer.disconnect();
        gsap.killTweensOf(count);
        number.textContent = String(value);
      };
    });

    return () => media.revert();
  }, [value]);

  return <><span className="sr-only">{value}</span><span ref={ref} aria-hidden="true" className="refresh-stat__number">{value}</span></>;
}
