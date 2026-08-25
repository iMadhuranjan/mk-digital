"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ClientLogoItem } from "@/src/libs/getClientLogos";

const BASE_SPEED = 2;

/* ── Single logo item ────────────────────────────────────── */
function LogoItem({ name, logo, h }: { name: string; logo: string; h: number; }) {
  const [err, setErr] = useState(false);

  return (
    <div
      className="shrink-0 flex items-center justify-center select-none"
      style={{ paddingInline: "clamp(22px, 3.2vw, 52px)" }}
    >
      {logo && !err ? (
        <div
          style={{
            position: "relative",
            height: h,
            width: 170,
            opacity: 0.35,
            transition: "opacity 0.3s ease, transform 0.3s ease",
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLDivElement).style.opacity = "0.8";
            (e.currentTarget as HTMLDivElement).style.transform = "scale(1.1)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLDivElement).style.opacity = "0.35";
            (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
          }}
        >
          <Image
            src={logo}
            alt={name}
            fill
            sizes="170px"
            quality={60}
            draggable={false}
            onError={() => setErr(true)}
            style={{
              objectFit: "contain",
              filter: "grayscale(1) brightness(0) invert(1)",
            }}
          />
        </div>
      ) : (
        <span
          className="font-heading font-black uppercase whitespace-nowrap"
          style={{
            fontSize: "clamp(11px, 1.4vw, 14px)",
            letterSpacing: "0.08em",
            color: "rgba(255,255,255,0.22)",
          }}
        >
          {name}
        </span>
      )}
    </div>
  );
}

/* ── Scroll-velocity ticker ──────────────────────────────── */
function LogoTicker({ clients }: { clients: ClientLogoItem[] }) {
  const ITEMS = [...clients, ...clients, ...clients, ...clients];
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const velRef = useRef(BASE_SPEED);
  const lastScroll = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    lastScroll.current = window.scrollY;
    let raf: number;

    const onScroll = () => {
      const delta = window.scrollY - lastScroll.current;
      lastScroll.current = window.scrollY;
      velRef.current = BASE_SPEED + Math.abs(delta) * 0.3;
    };

    const tick = () => {
      velRef.current += (BASE_SPEED - velRef.current) * 0.05;
      posRef.current -= velRef.current;

      const track = trackRef.current;
      if (track) {
        const half = track.scrollWidth / 2;
        if (posRef.current < -half) posRef.current += half;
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
    <div
      ref={trackRef}
      className="flex items-center will-change-transform"
      style={{ width: "max-content" }}
    >
      {ITEMS.map((c, i) => (
        <LogoItem key={i} name={c.name} logo={c.logo} h={c.logo_height} />
      ))}
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────── */
export function ClientLogos({ clients }: { clients: ClientLogoItem[] }) {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        borderTop: "1px solid transparent",
        borderBottom: "1px solid transparent",
        borderImage: "linear-gradient(to right, transparent 0%, rgba(249,115,22,0.45) 25%, rgba(249,115,22,0.45) 75%, transparent 100%) 1",
        background: "rgba(10,10,10,0.9)",
      }}
    >
      {/* Mobile heading — centered above ticker, hidden on desktop */}
      <div
        className="flex sm:hidden flex-col items-center justify-center py-4"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
      >
        <p
          className="font-body uppercase text-white/25 mb-1"
          style={{ fontSize: "9px", letterSpacing: "0.22em" }}
        >
          Trusted by
        </p>
        <h3
          className="font-heading font-black text-white leading-tight text-center"
          style={{ fontSize: "clamp(1.1rem, 4vw, 1.4rem)" }}
        >
          Brands We&apos;ve Built For
        </h3>
      </div>

      <div className="flex items-stretch">

        {/* Left — fixed heading (desktop only) */}
        <div
          className="shrink-0 hidden sm:flex flex-col justify-center px-8 lg:px-12"
          style={{
            borderRight: "1px solid rgba(255,255,255,0.06)",
            minWidth: "clamp(180px, 18vw, 260px)",
            paddingBlock: "24px",
          }}
        >
          <p
            className="font-body uppercase text-white/25 mb-1.5"
            style={{ fontSize: "9px", letterSpacing: "0.22em" }}
          >
            Trusted by
          </p>
          <h3
            className="font-heading font-black text-white leading-tight"
            style={{ fontSize: "clamp(1.2rem, 2vw, 1.75rem)" }}
          >
            Brands We&apos;ve<br />Built For
          </h3>
        </div>

        {/* Right — logo ticker, centered vertically */}
        <div className="flex-1 overflow-hidden relative flex items-center">
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 z-10 w-14 pointer-events-none"
            style={{ background: "linear-gradient(to right, #0a0a0a 0%, transparent 100%)" }}
          />
          <div
            aria-hidden
            className="absolute inset-y-0 right-0 z-10 w-16 pointer-events-none"
            style={{ background: "linear-gradient(to left, #0a0a0a 0%, transparent 100%)" }}
          />
          <LogoTicker clients={clients} />
        </div>

      </div>
    </section>
  );
}
