"use client";

import { useEffect, useState } from "react";
import ConsultationButton from "./ConsultationButton";

export default function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home-hero");
    const footer = document.querySelector(".site-footer");
    if (!hero || !footer) return;

    const update = () => {
      setVisible(hero.getBoundingClientRect().bottom <= 72 &&
        footer.getBoundingClientRect().top > window.innerHeight + 64);
    };
    const observer = new IntersectionObserver(update, {
      rootMargin: "-72px 0px 64px",
    });
    observer.observe(hero);
    observer.observe(footer);
    update();
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="refresh-sticky" data-visible={visible} inert={!visible} aria-label="初回相談のお申し込み">
      <ConsultationButton position="home_sticky" />
    </aside>
  );
}
