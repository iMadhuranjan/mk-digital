"use client";

import { motion } from "framer-motion";
import { EASE, VP, BeamBorder } from "./shared";

interface Props {
  onQuote: () => void;
}

export function ServiceCta({ onQuote }: Props) {
  return (
    <section className="relative overflow-hidden py-10 lg:py-20" style={{ background: "#070707", borderTop: "1px solid rgba(249,115,22,0.1)" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 80% at 50% 110%, rgba(249,115,22,0.09) 0%, transparent 65%)" }} />
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 lg:px-0 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={VP} transition={{ duration: 0.7, ease: EASE }}>
          <p className="font-body uppercase mb-5"
            style={{ fontSize: 9.5, letterSpacing: "0.38em", color: "rgba(249,115,22,0.6)" }}>
            Ready to get started?
          </p>
          <h2 className="font-heading font-black tracking-tight leading-tight mb-5"
            style={{ fontSize: "clamp(2.5rem,5.5vw,5.5rem)", color: "#fff", letterSpacing: "-0.025em" }}>
            Let&apos;s build something great.
          </h2>
          <p className="font-body mb-10"
            style={{ fontSize: 16, color: "rgba(255,255,255,0.35)", lineHeight: 1.85, maxWidth: 400, margin: "0 auto 40px" }}>
            Tell us about your project and we&apos;ll send you a custom proposal within 24 hours — no strings attached.
          </p>
          <BeamBorder>
            <button onClick={onQuote} className="relative z-10 font-body font-bold inline-flex items-center gap-2.5 rounded-full text-white cursor-pointer"
              style={{ background: "linear-gradient(135deg,#ff8c38,#e05c00)", padding: "15px 38px", fontSize: 15, border: "none", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2), 0 20px 60px rgba(249,115,22,0.3)" }}>
              Get a Free Quote
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </BeamBorder>
        </motion.div>
      </div>
    </section>
  );
}
