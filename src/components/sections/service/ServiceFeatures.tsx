"use client";

import { motion } from "framer-motion";
import { EASE, VP, Label } from "./shared";
import type { ServicePageData } from "@/src/libs/getServicePage";

const CHECK_ICON = "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z";

interface Props {
  page: ServicePageData;
}

export function ServiceFeatures({ page }: Props) {
  if (!page.features?.length) return null;

  return (
    <section className="relative py-10 lg:py-20 overflow-hidden" style={{ background: "#070707" }}>
      {/* Ambient background detail — echoes Hero's grid + glow so the section doesn't feel flat */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute rounded-full blur-[130px] opacity-25"
          style={{ width: 500, height: 500, top: "-15%", left: "-8%", background: "radial-gradient(circle, rgba(249,115,22,0.14), transparent 70%)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: `linear-gradient(rgba(249,115,22,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.02) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at 20% 20%, black 0%, transparent 60%)",
            WebkitMaskImage: "radial-gradient(ellipse at 20% 20%, black 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 md:px-12 lg:px-0">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={VP} transition={{ duration: 0.65, ease: EASE }}
          className="mb-14">
          <Label text="Core Features" />
          <h2 className="font-heading font-black tracking-tight leading-tight"
            style={{ fontSize: "clamp(2rem,3.6vw,3.6rem)", color: "#fff", letterSpacing: "-0.022em", wordSpacing: "0.14em", maxWidth: "22ch" }}>
            What&apos;s in your package
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {page.features.map((f, i) => (
            <FeatureCard key={i} title={f.title} description={f.description} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ title, description, index }: { title: string; description: string; index: number }) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VP}
      transition={{ duration: 0.6, ease: EASE, delay: Math.min(index * 0.055, 0.28) }}
      whileHover={{ y: -5 }}
      className="group relative border bg-white/[0.026] border-white/[0.07] rounded-[20px] overflow-hidden transition-[border-color,box-shadow,background-color] duration-300 hover:border-orange-500/40 hover:bg-white/4 hover:shadow-[0_12px_48px_rgba(249,115,22,0.12)]"
      style={{ padding: "28px 26px 30px", cursor: "default" }}>

      {/* Corner glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: "radial-gradient(circle at 85% -10%, rgba(249,115,22,0.1), transparent 55%)" }} />

      {/* Index numeral — subtle editorial detail */}
      <span className="font-heading font-black absolute select-none"
        style={{ top: 14, right: 20, fontSize: 34, color: "rgba(255,255,255,0.09)", letterSpacing: "-0.02em" }}>
        {num}
      </span>

      {/* Icon row */}
      <div className="relative flex items-center gap-3 mb-5">
        <div className="transition-transform duration-300 group-hover:scale-110"
          style={{ width: 44, height: 44, borderRadius: 13, background: "linear-gradient(145deg, rgba(249,115,22,0.26), rgba(249,115,22,0.1))", border: "1px solid rgba(249,115,22,0.35)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width={19} height={19} viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d={CHECK_ICON} />
          </svg>
        </div>
        <span className="font-heading font-black transition-colors duration-300 group-hover:text-orange-50" style={{ fontSize: "1rem", color: "#fff", lineHeight: 1.2 }}>{title}</span>
      </div>

      {/* Divider */}
      <div className="relative" style={{ height: 1, background: "linear-gradient(90deg, rgba(249,115,22,0.2), transparent 70%)", marginBottom: 16 }} />

      {/* Description */}
      <p className="relative font-body" style={{ fontSize: 14, color: "rgba(255,255,255,0.68)", lineHeight: 1.8 }}>
        {description}
      </p>
    </motion.div>
  );
}
