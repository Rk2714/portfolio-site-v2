"use client";

import { useEffect, useState } from "react";
import ConsultationButton from "./ConsultationButton";

export default function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home-hero") ?? document.getElementById("page-hero");
    const contact = document.getElementById("contact");
    const footer = document.querySelector(".site-footer");
    if (!hero || !footer) return;

    const update = () => {
      const pastHero = hero.getBoundingClientRect().bottom <= 72;
      const beforeFooter = footer.getBoundingClientRect().top > window.innerHeight + 64;
      const beforeContact = !contact || contact.getBoundingClientRect().top > window.innerHeight - 16;
      setVisible(pastHero && beforeFooter && beforeContact);
    };
    const observer = new IntersectionObserver(update, {
      rootMargin: "-72px 0px 64px",
    });
    observer.observe(hero);
    if (contact) observer.observe(contact);
    observer.observe(footer);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <aside className="refresh-sticky" data-visible={visible} inert={!visible} aria-label="初回相談のお申し込み">
      <ConsultationButton position="home_sticky" />
    </aside>
  );
}
