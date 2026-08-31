"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ScrollStack, { ScrollStackItem } from "@/src/components/ui/ScrollStack";
import type { ProcessStepItem } from "@/src/libs/getProcess";

const EASE = [0.22, 1, 0.36, 1] as const;
const VP   = { once: true, amount: 0.2 } as const;

/* ── Revolving beam border ───────────────────────────────── */
function CardBeamBorder({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative w-full rounded-3xl overflow-hidden"
      style={{ padding: "1px", background: "rgba(255,255,255,0.04)" }}
    >
      <motion.div
        className="absolute pointer-events-none"
        style={{
          inset: "-100%",
          background:
            "conic-gradient(from 0deg, transparent 0deg, transparent 288deg, rgba(249,115,22,0.15) 308deg, rgba(249,115,22,0.9) 335deg, rgba(251,146,60,1) 348deg, rgba(249,115,22,0.35) 357deg, transparent 360deg)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
      />
      {children}
    </div>
  );
}

/* ── Step card ───────────────────────────────────────────── */
function StepCard({ num, title, subtitle, desc, extraDesc, tags, img }: {
  num: string; title: string; subtitle: string; desc: string; extraDesc: string; tags: string[]; img: string;
}) {
  return (
    <div className="w-full max-w-7xl mx-auto px-2">
      <CardBeamBorder>
        <div
          className="relative w-full rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(145deg, #161412 0%, #111010 45%, #0f0e0e 100%)",
            boxShadow: "0 40px 100px rgba(0,0,0,0.7), 0 0 0 0px rgba(249,115,22,0), inset 0 1px 0 rgba(255,255,255,0.07), inset 0 -1px 0 rgba(0,0,0,0.4)",
            minHeight: "clamp(320px, 54vh, 520px)",
          }}
        >
          {/* Top orange accent line — wider, brighter */}
          <div
            aria-hidden
            className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, rgba(249,115,22,1) 0%, rgba(249,115,22,0.5) 30%, rgba(249,115,22,0.1) 60%, transparent 80%)",
            }}
          />

          {/* Top-left corner warm glow */}
          <div
            aria-hidden
            className="absolute top-0 left-0 pointer-events-none"
            style={{
              width: "45%",
              height: "55%",
              background:
                "radial-gradient(ellipse at 0% 0%, rgba(249,115,22,0.12) 0%, transparent 60%)",
            }}
          />

          {/* Bottom-right warm fill */}
          <div
            aria-hidden
            className="absolute bottom-0 right-0 pointer-events-none"
            style={{
              width: "40%",
              height: "40%",
              background:
                "radial-gradient(ellipse at 100% 100%, rgba(249,115,22,0.06) 0%, transparent 65%)",
            }}
          />

          {/* Ghost step number — bottom-right, orange tinted, large */}
          <span
            aria-hidden
            className="absolute font-heading font-black select-none pointer-events-none leading-none"
            style={{
              bottom: "-0.15em",
              right: "clamp(1rem, 2.5vw, 2.5rem)",
              fontSize: "clamp(7rem, 12vw, 12rem)",
              color: "transparent",
              WebkitTextStroke: "2px rgba(249,115,22,0.18)",
              zIndex: 1,
              filter: "drop-shadow(0 0 30px rgba(249,115,22,0.08))",
            }}
          >
            {num}
          </span>

          {/* ── Content ─────────────────────────────────────── */}
          <div
            className="relative flex flex-col md:flex-row"
            style={{ position: "relative", zIndex: 2, padding: "clamp(1.25rem, 3.5vw, 3.5rem)" }}
          >

            {/* ── Left col: icon + vertical step label ─────── */}
            <div
              className="md:shrink-0 flex flex-row md:flex-col items-center md:items-start justify-between md:justify-between md:pr-8"
              style={{ minWidth: "clamp(56px, 7vw, 90px)" }}
            >
              <div className="flex items-center gap-3 md:block">
                {/* Icon with glow box */}
                <div
                  className="relative shrink-0 flex items-center justify-center rounded-xl"
                  style={{
                    width: "clamp(2.8rem, 4.2vw, 3.6rem)",
                    height: "clamp(2.8rem, 4.2vw, 3.6rem)",
                    background: "rgba(249,115,22,0.08)",
                    border: "1px solid rgba(249,115,22,0.2)",
                    boxShadow: "0 0 20px rgba(249,115,22,0.12), inset 0 1px 0 rgba(249,115,22,0.15)",
                    padding: "8px",
                  }}
                >
                  {img && (
                    <Image
                      src={img}
                      alt={title}
                      fill
                      sizes="72px"
                      className="object-contain p-2"
                      style={{ filter: "drop-shadow(0 0 8px rgba(249,115,22,0.5))" }}
                    />
                  )}
                </div>

                {/* Step label — mobile */}
                <span
                  className="font-body font-semibold text-[#f97316]/50 uppercase md:hidden"
                  style={{ fontSize: "8px", letterSpacing: "0.28em" }}
                >
                  Step {num}
                </span>
              </div>

              {/* Step label — desktop vertical */}
              <span
                className="font-body font-semibold text-[#f97316]/40 uppercase hidden md:block"
                style={{
                  fontSize: "8px",
                  letterSpacing: "0.32em",
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                }}
              >
                Step {num}
              </span>
            </div>

            {/* ── Vertical divider (desktop) ───────────────── */}
            <div
              className="hidden md:block shrink-0 self-stretch w-px mx-2"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 0%, rgba(249,115,22,0.4) 15%, rgba(249,115,22,0.22) 85%, transparent 100%)",
              }}
            />

            {/* ── Right col: text ──────────────────────────── */}
            <div className="flex-1 flex flex-col mt-4 md:mt-0 md:pl-9">

              <div className="flex-1">
                {/* Title */}
                <h3
                  className="font-heading font-black text-white leading-[0.88] mb-2 md:mb-3"
                  style={{ fontSize: "clamp(2rem, 4.2vw, 4rem)" }}
                >
                  {title}
                </h3>

                {/* Subtitle */}
                <p
                  className="font-heading font-bold leading-snug mb-2.5 md:mb-4"
                  style={{
                    fontSize: "clamp(0.95rem, 1.5vw, 1.22rem)",
                    color: "rgba(249,115,22,0.95)",
                    letterSpacing: "0.01em",
                  }}
                >
                  {subtitle}
                </p>

                {/* Orange short rule */}
                <div
                  className="mb-3 md:mb-5 h-px"
                  style={{
                    width: "clamp(36px, 3vw, 52px)",
                    background: "linear-gradient(to right, rgba(249,115,22,0.8), transparent)",
                  }}
                />

                {/* Main description */}
                <p
                  className="font-body mb-3 md:mb-4"
                  style={{
                    fontSize: "clamp(14px, 1.1vw, 15px)",
                    lineHeight: 1.85,
                    color: "rgba(255,255,255,0.78)",
                  }}
                >
                  {desc}
                </p>

                {/* Extra paragraph — desktop */}
                {extraDesc && (
                  <p
                    className="font-body hidden md:block"
                    style={{
                      fontSize: "clamp(13.5px, 1vw, 14.5px)",
                      lineHeight: 1.85,
                      color: "rgba(255,255,255,0.52)",
                    }}
                  >
                    {extraDesc}
                  </p>
                )}
              </div>

              {/* Tags — pill chips */}
              {tags.length > 0 && (
                <div
                  className="flex flex-wrap gap-1.5 md:gap-2 mt-auto pt-3 md:pt-6"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                  {tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="font-body text-[10px] md:text-[11.5px] px-2.5 py-0.75 md:px-3 md:py-1"
                      style={{
                        letterSpacing: "0.02em",
                        color: "rgba(255,255,255,0.6)",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.09)",
                        borderRadius: "999px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

            </div>
          </div>
        </div>
      </CardBeamBorder>
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────── */
export function Process({ steps }: { steps: ProcessStepItem[] }) {
  return (
    <section className="relative" style={{ background: "#0a0a0a" }}>

      <div className="relative z-10 pt-8 md:pt-16 pb-5 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VP}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p
            className="font-body uppercase text-white/25 mb-3"
            style={{ fontSize: "10px", letterSpacing: "0.25em" }}
          >
            Our process
          </p>
          <h2
            className="font-heading font-black leading-[1.04] tracking-tight whitespace-nowrap"
            style={{ fontSize: "clamp(2.4rem, 9vw, 5.5rem)" }}
          >
            <span className="text-white">How We </span>
            <span className="text-[#f97316]">Work.</span>
          </h2>
        </motion.div>
      </div>

      <div className="relative z-10">
        <ScrollStack>
          {steps.map((step: ProcessStepItem) => (
            <ScrollStackItem key={step._id}>
              <StepCard
                num={String(step.sort_order).padStart(2, "0")}
                title={step.title}
                subtitle={step.subtitle}
                desc={step.desc}
                extraDesc={step.extra_desc}
                tags={step.tags}
                img={step.img}
              />
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>

    </section>
  );
}
