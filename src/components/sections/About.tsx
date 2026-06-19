"use client";

import { motion } from "framer-motion";
import { AboutScene } from "./AboutScene";

const EASE = [0.22, 1, 0.36, 1] as const;
const VP   = { once: true, amount: 0.3 } as const;

export function About() {
  return (
    <section
      className="relative bg-[#0a0a0a] overflow-hidden"
      style={{ minHeight: "clamp(560px, 82vh, 860px)" }}
    >
      {/* Orange ambient glow left */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 55% at 10% 50%, rgba(249,115,22,0.06) 0%, transparent 70%)",
        }}
      />

      <div
        className="relative z-10 flex flex-row items-stretch"
        style={{ minHeight: "clamp(560px, 82vh, 860px)" }}
      >
        {/* ── LEFT — Earth panel ──────────────────────────── */}
        <div
          className="hidden lg:block relative shrink-0"
          style={{ width: "clamp(340px, 44%, 580px)", alignSelf: "stretch" }}
        >
          <AboutScene />
        </div>

        {/* ── RIGHT — text, min-w-0 prevents overflow ──────── */}
        <div
          className="flex-1 min-w-0 flex flex-col justify-center"
          style={{
            padding:
              "clamp(56px,8vw,100px) clamp(28px,6vw,80px) clamp(56px,8vw,100px) clamp(20px,4vw,60px)",
          }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VP}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-heading font-black leading-[1.04] tracking-tight mb-10"
            style={{ fontSize: "clamp(2.8rem, 4.5vw, 5.5rem)" }}
          >
            <span className="text-white">Who We </span>
            <span className="text-[#f97316]">Are.</span>
          </motion.h2>

          <div className="space-y-6">
            {[
              {
                text: "MK Digital is a results-driven digital agency for businesses that want real growth — not just a beautiful website. With 5+ years in web development and SEO, we build custom websites engineered to rank, convert, and scale.",
                delay: 0.10,
              },
              {
                text: "AI is reshaping how the world searches and we are ahead of it. We deliver AI-ready websites, Chatbots, and Management Systems optimised for ChatGPT, Claude, Gemini, and beyond. Every site we build is both SEO and AEO optimised.",
                delay: 0.18,
              },
              {
                text: "From launch day, we work alongside you — capturing organic traffic through SEO and paid clicks through Google Ads. One agency. One goal. Your complete online growth.",
                delay: 0.26,
              },
            ].map(({ text, delay }, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VP}
                transition={{ duration: 0.6, delay, ease: EASE }}
                className="font-body text-[#ffe9e9]"
                style={{ fontSize: "clamp(14px, 1.4vw, 15.5px)", lineHeight: 1.82 }}
              >
                {text}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
