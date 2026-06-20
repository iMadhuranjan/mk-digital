"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import type { TestimonialSlide } from "@/src/libs/getTestimonials";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Props { slides: TestimonialSlide[] }

export function Testimonials({ slides }: Props) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    setActive((next + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(active + 1), 3500);
    return () => clearInterval(t);
  }, [active, paused, go]);

  if (!slides.length) return null;
  const slide = slides[active];

  return (
    <section
      className="flex flex-col lg:flex-row lg:items-center lg:min-h-[90vh]"
      style={{ position: "relative", background: "#0a0a0a", overflow: "hidden" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ── Full-bleed photo — right half (desktop only) ─────── */}
      <div
        className="hidden lg:block"
        style={{
          position: "absolute",
          top: "12%", right: "clamp(16px,3vw,48px)", bottom: "12%",
          width: "34%", borderRadius: 20, overflow: "hidden", zIndex: 0,
        }}
      >
        <AnimatePresence>
          <motion.div
            key={`photo-${active}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            style={{ position: "absolute", inset: 0 }}
          >
            <Image
              src={slide.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(slide.name)}&background=1a1a1a&color=f97316&size=400`}
              alt={slide.name}
              fill sizes="34vw"
              style={{ objectFit: "cover", objectPosition: "center top" }}
              priority={active === 0}
            />
          </motion.div>
        </AnimatePresence>

        {/* Left gradient */}
        <div aria-hidden style={{
          position: "absolute", inset: 0, zIndex: 2,
          background: "linear-gradient(to right, #0a0a0a 0%, rgba(10,10,10,0.55) 28%, transparent 58%)",
        }} />
        {/* Bottom gradient */}
        <div aria-hidden style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "35%", zIndex: 2,
          background: "linear-gradient(to top, rgba(10,10,10,0.65) 0%, transparent 100%)",
        }} />

        {/* Accent bar — top */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`bar-${active}`}
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4,
              background: slide.accent, transformOrigin: "left", zIndex: 3 }}
          />
        </AnimatePresence>

        {/* Name badge — bottom left of photo */}
        <div style={{ position: "absolute", bottom: 20, left: 20, zIndex: 3 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={`badge-${active}`}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <p className="font-heading font-black" style={{ fontSize: 14, color: "#fff" }}>{slide.name}</p>
              <p className="font-body" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>{slide.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Content column ─────────────────────────────────────── */}
      <div
        className="relative flex flex-col w-full lg:min-h-[90vh] lg:justify-center"
        style={{ maxWidth: "clamp(340px, 70%, 820px)", padding: "clamp(40px,5vw,40px) clamp(20px,6vw,96px)" }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, ease: EASE }}
          style={{ marginBottom: "clamp(16px,3vh,40px)" }}
        >
          <p className="font-body uppercase"
            style={{ fontSize: 9, letterSpacing: "0.36em", color: "rgba(255,255,255,0.28)", marginBottom: 10 }}>
            Client stories
          </p>
          <h2 className="font-heading font-black leading-[1.03] tracking-tight"
            style={{ fontSize: "clamp(1.8rem,3.8vw,3.6rem)", wordSpacing: "0.06em" }}>
            <span style={{ color: "#fff" }}>What our clients </span>
            <span style={{ color: "#f97316" }}>say.</span>
          </h2>
        </motion.div>

        {/* Quote */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div aria-hidden className="font-heading font-black select-none pointer-events-none"
            style={{ fontSize: "clamp(48px,7vw,88px)", lineHeight: 0.8, color: slide.accent,
              opacity: 0.08, transition: "color 0.6s ease", userSelect: "none", marginBottom: -10 }}>
            &#8220;
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.48, ease: EASE }}
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
                {Array(5).fill(0).map((_, i) => (
                  <svg key={i} width={17} height={17} viewBox="0 0 20 20" fill={slide.accent}>
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote text */}
              <p className="font-body"
                style={{ fontSize: "clamp(1.05rem,1.9vw,1.42rem)", lineHeight: 1.82,
                  color: "rgba(255,255,255,0.84)", fontStyle: "italic", marginBottom: 32 }}>
                {slide.quote}
              </p>

              {/* Attribution */}
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {/* Avatar — mobile only */}
                <div className="lg:hidden"
                  style={{ width: 44, height: 44, borderRadius: "50%", overflow: "hidden",
                    flexShrink: 0, position: "relative", border: `2px solid ${slide.accent}55` }}>
                  <Image
                    src={slide.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(slide.name)}&background=1a1a1a&color=f97316&size=200`}
                    alt={slide.name} fill sizes="44px"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </div>
                {/* Accent bar — desktop only */}
                <div className="hidden lg:block"
                  style={{ width: 3, height: 36, borderRadius: 99, background: slide.accent,
                    flexShrink: 0, transition: "background 0.5s ease" }} />
                <div>
                  <p className="font-heading font-black" style={{ fontSize: 15, color: "#fff", marginBottom: 2 }}>
                    {slide.name}
                  </p>
                  <p className="font-body" style={{ fontSize: 11.5, color: "rgba(255,255,255,0.32)", letterSpacing: "0.02em" }}>
                    {slide.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 12 }}>
          <NavBtn onClick={() => go(active - 1)} dir="prev" />
          <SlideDots total={slides.length} active={active} accent={slide.accent} onGo={go} />
          <NavBtn onClick={() => go(active + 1)} dir="next" />
        </div>
      </div>
    </section>
  );
}

/* ── Dots: index-keyed window, pill for active ───────────── */
function SlideDots({ total, active, accent, onGo }: {
  total: number; active: number; accent: string; onGo: (i: number) => void;
}) {
  if (total <= 1) return null;
  const MAX = 6;
  const count = Math.min(total, MAX);
  let start = active - Math.floor(count / 2);
  start = Math.max(0, Math.min(start, total - count));
  const indices = Array.from({ length: count }, (_, k) => start + k);
  return (
    <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
      {indices.map((i) => (
        <button key={i} onClick={() => onGo(i)} aria-label={`Slide ${i + 1}`}
          style={{ width: i === active ? 22 : 6, height: 6, borderRadius: 99,
            background: i === active ? accent : "rgba(255,255,255,0.18)",
            border: "none", outline: "none", padding: 0, cursor: "pointer", WebkitTapHighlightColor: "transparent",
            transition: "width 0.36s cubic-bezier(0.22,1,0.36,1), background 0.28s ease" }} />
      ))}
    </div>
  );
}

/* ── Nav arrow button ────────────────────────────────────── */
function NavBtn({ onClick, dir }: { onClick: () => void; dir: "prev" | "next" }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      aria-label={dir === "prev" ? "Previous" : "Next"}
      style={{
        width: 44, height: 44, borderRadius: "50%", flexShrink: 0, outline: "none", WebkitTapHighlightColor: "transparent",
        border: `1px solid ${hov ? "rgba(249,115,22,0.75)" : "rgba(249,115,22,0.22)"}`,
        background: hov ? "rgba(249,115,22,0.12)" : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", transition: "all 0.2s ease",
        transform: hov ? "scale(1.1)" : "scale(1)",
      }}
    >
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none"
        stroke={hov ? "#f97316" : "rgba(249,115,22,0.55)"}
        strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"
        style={{ transition: "stroke 0.2s" }}>
        {dir === "prev" ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
      </svg>
    </button>
  );
}
