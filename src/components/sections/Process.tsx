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
      style={{ padding: "1px", background: "rgba(255,255,255,0.05)" }}
    >
      <motion.div
        className="absolute pointer-events-none"
        style={{
          inset: "-100%",
          background:
            "conic-gradient(from 0deg, transparent 0deg, transparent 295deg, rgba(249,115,22,0.25) 315deg, rgba(249,115,22,0.85) 338deg, rgba(251,146,60,0.95) 350deg, rgba(249,115,22,0.3) 358deg, transparent 360deg)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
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
            background: "#111111",
            boxShadow: "0 32px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)",
            display: "flex",
            flexDirection: "column",
            minHeight: "clamp(360px, 58vh, 500px)",
          }}
        >
          {/* Orange accent — top-left fade */}
          <div
            aria-hidden
            className="absolute top-0 left-0 right-0 h-px pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, rgba(249,115,22,1) 0%, rgba(249,115,22,0.35) 22%, transparent 50%)",
            }}
          />

          {/* Ghost number — clean white outline, z-index behind content */}
          <span
            aria-hidden
            className="absolute font-heading font-black select-none pointer-events-none leading-none"
            style={{
              bottom: "0",
              right: "clamp(1rem, 2.5vw, 2rem)",
              fontSize: "clamp(5.5rem, 9vw, 9rem)",
              color: "transparent",
              WebkitTextStroke: "2px rgba(255,255,255,0.22)",
              zIndex: 1,
            }}
          >
            {num}
          </span>

          {/* Subtle top-left orange ambient */}
          <div
            aria-hidden
            className="absolute top-0 left-0 pointer-events-none"
            style={{
              width: "38%",
              height: "50%",
              background:
                "radial-gradient(ellipse at 0% 0%, rgba(249,115,22,0.1) 0%, transparent 65%)",
            }}
          />

          {/* ── Content ─────────────────────────────────────── */}
          <div
            className="relative flex flex-col md:flex-row"
            style={{
              position: "relative",
              zIndex: 2,
              padding: "clamp(2rem, 3.5vw, 3.5rem)",
            }}
          >

            {/* ── Left col: image icon + step label ─────────── */}
            <div
              className="md:shrink-0 flex flex-row md:flex-col items-center md:items-start justify-between md:justify-between md:pr-8"
              style={{ minWidth: "clamp(56px, 7vw, 88px)" }}
            >
              <div className="flex items-center gap-3 md:block">
                {/* Step image icon */}
                <div
                  className="relative shrink-0"
                  style={{
                    width: "clamp(2.6rem, 4vw, 3.4rem)",
                    height: "clamp(2.6rem, 4vw, 3.4rem)",
                  }}
                >
                  <Image
                    src={img}
                    alt={title}
                    fill
                    sizes="72px"
                    className="object-contain"
                    style={{ filter: "drop-shadow(0 0 10px rgba(249,115,22,0.35))" }}
                  />
                </div>

                {/* Step label — mobile only (horizontal) */}
                <p
                  className="font-body font-semibold text-white/25 uppercase md:hidden"
                  style={{ fontSize: "8px", letterSpacing: "0.26em" }}
                >
                  Step {num}
                </p>
              </div>

              {/* Step label — desktop only (vertical) */}
              <p
                className="font-body font-semibold text-white/20 uppercase hidden md:block"
                style={{
                  fontSize: "8px",
                  letterSpacing: "0.28em",
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                }}
              >
                Step {num}
              </p>
            </div>

            {/* ── Vertical divider (desktop only) ─────────────── */}
            <div
              className="hidden md:block shrink-0 self-stretch w-px mx-1"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 0%, rgba(249,115,22,0.3) 18%, rgba(249,115,22,0.18) 82%, transparent 100%)",
              }}
            />

            {/* ── Right col: all text ──────────────────────────── */}
            <div className="flex-1 flex flex-col mt-5 md:mt-0 md:pl-8">

              <div className="flex-1">
                {/* Title */}
                <h3
                  className="font-heading font-black text-white leading-[0.88] mb-2.5"
                  style={{ fontSize: "clamp(2.2rem, 4vw, 3.8rem)" }}
                >
                  {title}
                </h3>

                {/* Subtitle */}
                <p
                  className="font-heading font-black leading-snug mb-3"
                  style={{
                    fontSize: "clamp(0.92rem, 1.45vw, 1.2rem)",
                    color: "rgba(249,115,22,0.9)",
                  }}
                >
                  {subtitle}
                </p>

                {/* Orange divider */}
                <div
                  className="mb-4 w-9 h-px"
                  style={{ background: "rgba(249,115,22,0.5)" }}
                />

                {/* Description */}
                <p
                  className="font-body mb-3"
                  style={{
                    fontSize: "clamp(13px, 1.05vw, 14.5px)",
                    lineHeight: 1.88,
                    color: "rgba(255,255,255,0.62)",
                  }}
                >
                  {desc}
                </p>

                {/* Extra paragraph — desktop only */}
                <p
                  className="font-body hidden md:block"
                  style={{
                    fontSize: "clamp(13px, 1.05vw, 14.5px)",
                    lineHeight: 1.88,
                    color: "rgba(255,255,255,0.45)",
                  }}
                >
                  {extraDesc}
                </p>
              </div>

              {/* Tags — pinned to bottom */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-auto pt-6 pb-1">
                {tags.map((tag: string, i: number) => (
                  <div key={tag} className="flex items-center gap-2">
                    <span
                      className="shrink-0 w-1 h-1 rounded-full"
                      style={{
                        background: "#f97316",
                        boxShadow: "0 0 5px rgba(249,115,22,0.6)",
                      }}
                    />
                    <span
                      className="font-body text-white/35"
                      style={{ fontSize: "12px", letterSpacing: "0.015em" }}
                    >
                      {tag}
                    </span>
                    {i < tags.length - 1 && (
                      <span className="text-white/10 text-xs ml-1">—</span>
                    )}
                  </div>
                ))}
              </div>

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
