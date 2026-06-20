"use client";

import { motion } from "framer-motion";
import { EASE, VP, Label } from "./shared";
import type { ServicePageData } from "@/src/libs/getServicePage";

const ICONS = [
  /* 0 */ "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  /* 1 */ "M13 10V3L4 14h7v7l9-11h-7z",
  /* 2 */ "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  /* 3 */ "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
  /* 4 */ "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
  /* 5 */ "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
];

interface Props {
  page: ServicePageData;
}

export function ServiceFeatures({ page }: Props) {
  if (!page.features?.length) return null;

  return (
    <section className="py-10 lg:py-20" style={{ background: "#070707" }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 lg:px-0">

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
  const iconPath = ICONS[index % ICONS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VP}
      transition={{ duration: 0.6, ease: EASE, delay: Math.min(index * 0.055, 0.28) }}
      whileHover={{ y: -5 }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(249,115,22,0.35)";
        el.style.boxShadow   = "0 8px 40px rgba(249,115,22,0.08)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.07)";
        el.style.boxShadow   = "none";
      }}
      style={{
        background: "rgba(255,255,255,0.026)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 20,
        padding: "28px 26px 30px",
        cursor: "default",
        transition: "border-color 0.22s ease, box-shadow 0.22s ease",
      }}>

      {/* Icon row */}
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width: 44, height: 44, borderRadius: 13, background: "rgba(249,115,22,0.09)", border: "1px solid rgba(249,115,22,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width={19} height={19} viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d={iconPath} />
          </svg>
        </div>
        <span className="font-heading font-black" style={{ fontSize: "1rem", color: "#fff", lineHeight: 1.2 }}>{title}</span>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "rgba(255,255,255,0.05)", marginBottom: 16 }} />

      {/* Description */}
      <p className="font-body" style={{ fontSize: 13.5, color: "rgba(255,255,255,0.38)", lineHeight: 1.75 }}>
        {description}
      </p>
    </motion.div>
  );
}
