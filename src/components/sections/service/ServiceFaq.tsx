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
      style={{
        borderTop: index === 0 ? "1px solid rgba(255,255,255,0.07)" : "none",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
      }}>
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer"
        aria-expanded={open}>
        <span
          className="font-body font-semibold text-[15px] leading-snug"
          style={{ color: open ? "#fff" : "rgba(255,255,255,0.78)" }}>
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22 }}
          style={{
            width: 30, height: 30, borderRadius: "50%",
            border: `1px solid ${open ? "rgba(249,115,22,0.5)" : "rgba(255,255,255,0.12)"}`,
            background: open ? "rgba(249,115,22,0.1)" : "rgba(255,255,255,0.03)",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            transition: "border-color 0.2s, background 0.2s",
          }}>
          <svg width={11} height={11} viewBox="0 0 24 24" fill="none"
            stroke={open ? "#f97316" : "rgba(255,255,255,0.4)"}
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
        <p className="font-body pb-6 text-[14px] leading-relaxed pr-4 lg:pr-10"
          style={{ color: "rgba(255,255,255,0.45)" }}>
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
    <section className="py-10 lg:py-20" style={{ background: "#0a0a0a" }}>
      {/* FAQ structured data for Google rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 lg:px-0">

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
