"use client";

import { useEffect } from "react";

export function SectionSnap() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let isSnapping = false;
    let lastScrollY = window.scrollY;
    let accumulated = 0;

    const NAV_OFFSET = 96; // matches scroll-padding-top in globals.css

    const getOffsets = (): { el: HTMLElement; top: number }[] =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-snap]"))
        .map((el) => ({ el, top: el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET }))
        .sort((a, b) => a.top - b.top);

    const doSnap = () => {
      if (Math.abs(accumulated) < 24) {
        accumulated = 0;
        return;
      }

      const sy = window.scrollY;
      const items = getOffsets();
      if (!items.length) { accumulated = 0; return; }

      let best = items[0];
      let bestDist = Math.abs(sy - items[0].top);

      for (const item of items) {
        const d = Math.abs(sy - item.top);
        if (d < bestDist) { bestDist = d; best = item; }
      }

      accumulated = 0;

      if (bestDist < 6) return;

      isSnapping = true;
      best.el.scrollIntoView({ behavior: "smooth", block: "start" });

      const finish = () => {
        isSnapping = false;
        lastScrollY = window.scrollY;
      };

      if ("onscrollend" in window) {
        window.addEventListener("scrollend", finish, { once: true });
      } else {
        setTimeout(finish, 900);
      }
    };

    const onScroll = () => {
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (isSnapping) return;
      accumulated += delta;
      clearTimeout(timer);
      timer = setTimeout(doSnap, 90);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  return null;
}
