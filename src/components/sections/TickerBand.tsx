"use client";

import { useEffect, useRef } from "react";

const SERVICES = [
  "Web Design",
  "SEO",
  "WordPress",
  "Custom Websites",
  "Landing Pages",
  "Digital Growth",
];

// 6 repetitions gives enough width for seamless looping at any viewport
const ITEMS = [
  ...SERVICES,
  ...SERVICES,
  ...SERVICES,
  ...SERVICES,
  ...SERVICES,
  ...SERVICES,
];

const BASE_SPEED = 0.7; // px/frame default auto-scroll

export function TickerBand() {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const velRef = useRef(BASE_SPEED);
  const targetVelRef = useRef(BASE_SPEED);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Respect reduced-motion preference
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    lastScrollY.current = window.scrollY;
    let raf: number;

    const onScroll = () => {
      const delta = window.scrollY - lastScrollY.current;
      lastScrollY.current = window.scrollY;
      // scroll down → faster forward; scroll up → slow / reverse
      targetVelRef.current = BASE_SPEED + delta * 0.45;
    };

    const tick = () => {
      // lerp velocity → smooth inertia
      velRef.current += (targetVelRef.current - velRef.current) * 0.07;
      // decay target back to base speed
      targetVelRef.current += (BASE_SPEED - targetVelRef.current) * 0.055;

      posRef.current -= velRef.current;

      const track = trackRef.current;
      if (track) {
        const half = track.scrollWidth / 2;
        // wrap forward
        if (posRef.current < -half) posRef.current += half;
        // wrap backward
        if (posRef.current > 0) posRef.current -= half;

        track.style.transform = `translateX(${posRef.current}px)`;
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "rgba(10,10,10,0.60)",
        backdropFilter: "blur(20px) saturate(1.5)",
        WebkitBackdropFilter: "blur(20px) saturate(1.5)",
        borderTop: "1px solid rgba(249,115,22,0.14)",
        borderBottom: "1px solid rgba(249,115,22,0.10)",
        boxShadow:
          "0 0 60px 0 rgba(249,115,22,0.05) inset, 0 1px 0 0 rgba(255,255,255,0.03) inset",
        transform: "skewY(-2deg)",
        margin: "12px 0",
      }}
    >
      {/* left fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-48"
        style={{
          background:
            "linear-gradient(to right, #0a0a0a 30%, transparent 100%)",
        }}
      />
      {/* right fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-48"
        style={{
          background:
            "linear-gradient(to left, #0a0a0a 30%, transparent 100%)",
        }}
      />

      <div
        ref={trackRef}
        className="flex items-center will-change-transform"
        style={{ width: "max-content", paddingBlock: "22px" }}
      >
        {ITEMS.map((label, i) => (
          <span
            key={i}
            className="shrink-0 inline-flex items-center select-none"
            style={{ gap: "clamp(24px, 3vw, 44px)", paddingInline: "clamp(24px, 3vw, 44px)" }}
          >
            <span
              className="font-heading font-semibold uppercase whitespace-nowrap"
              style={{
                fontSize: "clamp(32px, 4vw, 52px)",
                letterSpacing: "0.03em",
                color: "rgba(249,115,22,0.88)",
                lineHeight: 1,
              }}
            >
              {label}
            </span>
            <span
              aria-hidden
              style={{
                color: "rgba(249,115,22,0.25)",
                fontSize: "clamp(18px, 2vw, 26px)",
                lineHeight: 1,
              }}
            >
              ✦
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
