"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";

// Slide-in on scroll. Below-the-fold blocks start slightly low and transparent and slide up (or in from the side
// for two-column layouts) when they enter the screen. The first section animates with plain CSS on load (globals.scss),
// so nothing flashes. Without JavaScript, or with "reduce motion", everything simply stays visible.
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const main = document.querySelector("main");
    if (!main) return;
    const first = main.querySelector(":scope > section, :scope > header");
    const targets: HTMLElement[] = [];

    main.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
      if (first && first.contains(group)) return; // handled by CSS on load
      Array.from(group.children).forEach((child) => {
        const el = child as HTMLElement;
        if (el.hasAttribute("data-stagger")) targets.push(...(Array.from(el.children) as HTMLElement[]));
        else targets.push(el);
      });
    });

    const vh = window.innerHeight;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).classList.add("rv-in");
          observer.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    targets.forEach((el, i) => {
      if (el.getBoundingClientRect().top < vh * 0.92) return; // already on screen: leave visible
      const index = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : i;
      el.style.setProperty("--rv-delay", `${Math.min(index, 5) * 90}ms`);
      el.classList.add("rv");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
