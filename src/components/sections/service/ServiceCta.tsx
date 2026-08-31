"use client";

import { motion } from "framer-motion";
import { EASE, VP, BeamBorder, Label } from "./shared";

interface Props {
  whatsappHref: string;
}

export function ServiceCta({ whatsappHref }: Props) {
  return (
    <section className="relative overflow-hidden py-10 lg:py-20" style={{ background: "#070707", borderTop: "1px solid rgba(249,115,22,0.1)" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 80% at 50% 110%, rgba(249,115,22,0.09) 0%, transparent 65%)" }} />
      <div className="absolute inset-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage: `linear-gradient(rgba(249,115,22,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.02) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at 50% 100%, black 0%, transparent 65%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 100%, black 0%, transparent 65%)",
        }} />
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 lg:px-0 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={VP} transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col items-center">
          <Label text="Ready to get started?" />
          <h2 className="font-heading font-black leading-tight mb-5"
            style={{ fontSize: "clamp(2.1rem,4.4vw,4.4rem)", color: "#fff", letterSpacing: "0em", wordSpacing: "0.14em" }}>
            Let&apos;s build something great.
          </h2>
          <p className="font-body mb-10"
            style={{ fontSize: 16, color: "rgba(255,255,255,0.62)", lineHeight: 1.85, maxWidth: 400, margin: "0 auto 40px" }}>
            Tell us about your project and we&apos;ll send you a custom proposal within 24 hours no strings attached.
          </p>
          <BeamBorder>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer"
              className="group relative z-10 font-body font-bold inline-flex items-center gap-3 rounded-full text-white cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: "linear-gradient(135deg,#ff8c38,#e05c00)", padding: "6px 6px 6px 32px", fontSize: 15, border: "none", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2), 0 20px 60px rgba(249,115,22,0.3)" }}>
              Get a Free Quote
              <span
                className="inline-flex items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5"
                style={{ width: 36, height: 36, background: "rgba(255,255,255,0.18)", flexShrink: 0 }}
              >
                <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </span>
            </a>
          </BeamBorder>
        </motion.div>
      </div>
    </section>
  );
}
