"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { EASE, VP, Label } from "./shared";
import type { ServicePageData } from "@/src/libs/getServicePage";

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VP}
      transition={{ duration: 0.5, ease: EASE, delay: Math.min(index * 0.06, 0.3) }}
      className="transition-colors duration-300"
      style={{
        borderRadius: 16,
        border: `1px solid ${open ? "rgba(249,115,22,0.35)" : "rgba(255,255,255,0.08)"}`,
        background: open ? "rgba(249,115,22,0.045)" : "rgba(255,255,255,0.025)",
        marginBottom: 10,
        overflow: "hidden",
      }}>
      <button
        onClick={() => setOpen(v => !v)}
        className="group w-full flex items-center gap-4 py-5 px-5 sm:px-6 text-left cursor-pointer"
        aria-expanded={open}>
        <span
          className="font-heading font-black shrink-0"
          style={{ fontSize: 12, color: open ? "#f97316" : "rgba(249,115,22,0.5)", letterSpacing: "0.02em", transition: "color 0.2s" }}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className="font-body font-semibold text-[15.5px] leading-snug flex-1 transition-colors duration-200"
          style={{ color: open ? "#fff" : "rgba(255,255,255,0.8)" }}>
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22 }}
          className="transition-transform duration-200 group-hover:scale-110"
          style={{
            width: 30, height: 30, borderRadius: "50%",
            border: `1px solid ${open ? "rgba(249,115,22,0.5)" : "rgba(255,255,255,0.14)"}`,
            background: open ? "rgba(249,115,22,0.14)" : "rgba(255,255,255,0.04)",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            transition: "border-color 0.2s, background 0.2s",
          }}>
          <svg width={11} height={11} viewBox="0 0 24 24" fill="none"
            stroke={open ? "#f97316" : "rgba(255,255,255,0.5)"}
            strokeWidth={2.5} strokeLinecap="round"
            style={{ transition: "stroke 0.2s" }}>
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        style={{ overflow: "hidden" }}>
        <p className="font-body pb-6 pl-10.5 sm:pl-11.5 text-[14.5px] leading-relaxed pr-5 sm:pr-10"
          style={{ color: "rgba(255,255,255,0.68)" }}>
          {a}
        </p>
      </motion.div>
    </motion.div>
  );
}

interface Props {
  page: ServicePageData;
}

export function ServiceFaq({ page }: Props) {
  if (!page.faqs?.length) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": page.faqs.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer,
      },
    })),
  };

  return (
    <section className="relative py-10 lg:py-20 overflow-hidden" style={{ background: "#0a0a0a" }}>
      {/* FAQ structured data for Google rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Ambient background detail — consistent with the rest of the page */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute rounded-full blur-[130px] opacity-20"
          style={{ width: 480, height: 480, bottom: "-15%", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle, rgba(249,115,22,0.14), transparent 70%)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: `linear-gradient(rgba(249,115,22,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.02) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at 50% 0%, black 0%, transparent 65%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 0%, black 0%, transparent 65%)",
          }}
        />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 sm:px-10 md:px-12 lg:px-0">

        {/* Centered header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={VP} transition={{ duration: 0.65, ease: EASE }}
          className="text-center mb-14">
          <Label text="FAQ" />
          <h2 className="font-heading font-black tracking-tight leading-tight"
            style={{ fontSize: "clamp(1.65rem,3.6vw,3.2rem)", color: "#fff", letterSpacing: "-0.022em", wordSpacing: "0.14em" }}>
            Common questions
          </h2>
        </motion.div>

        <div>
          {page.faqs.map((f, i) => (
            <FaqItem key={i} q={f.question} a={f.answer} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
