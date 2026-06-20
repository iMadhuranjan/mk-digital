"use client";

import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const VP   = { once: true, amount: 0.1 };

export function Label({ text }: { text: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 mb-5">
      <motion.span
        initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={VP}
        transition={{ duration: 0.42, ease: EASE }}
        style={{ transformOrigin: "left", width: 18, height: 1.5, background: "#f97316", borderRadius: 2, display: "block", flexShrink: 0 }} />
      <span className="font-body" style={{ fontSize: 9.5, letterSpacing: "0.36em", textTransform: "uppercase", color: "#f97316", fontWeight: 700 }}>
        {text}
      </span>
    </div>
  );
}

export function BeamBorder({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative inline-flex rounded-full overflow-hidden" style={{ padding: "1.5px", background: "rgba(255,255,255,0.16)" }}>
      <motion.div className="absolute inset-[-120%]"
        style={{ background: "conic-gradient(from 0deg, transparent 0deg, transparent 312deg, rgba(255,255,255,0.9) 356deg, transparent 360deg)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />
      {children}
    </div>
  );
}
