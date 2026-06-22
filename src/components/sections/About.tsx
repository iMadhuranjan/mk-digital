"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { AboutData } from "@/src/libs/getAbout";

const EASE = [0.22, 1, 0.36, 1] as const;
const VP   = { once: true, amount: 0.2 } as const;

export function About({ about }: { about: AboutData }) {
  return (
    <section className="relative bg-[#0a0a0a] overflow-hidden">
      {/* Ambient orange glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 55% at 10% 50%, rgba(249,115,22,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Layout: column on mobile, side-by-side on desktop */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center">

        {/* Image panel — left on desktop */}
        <div className="about-earth-panel shrink-0 order-2 lg:order-1 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VP}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative"
            style={{
              width: "clamp(220px, 28vw, 400px)",
              height: "clamp(220px, 28vw, 400px)",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 24px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(249,115,22,0.1)",
            }}
          >
            <Image
              src="/images/about.webp"
              alt="About MK Digital"
              fill
              sizes="(max-width: 1024px) 80vw, 38vw"
              className="object-cover object-center"
              priority
            />
            {/* Subtle orange rim overlay */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 0% 100%, rgba(249,115,22,0.12) 0%, transparent 55%)",
              }}
            />
          </motion.div>
        </div>

        {/* Text — top on mobile, right on desktop */}
        <div
          className="flex-1 min-w-0 flex flex-col justify-center order-1 lg:order-2"
          style={{
            padding:
              "clamp(56px,8vw,100px) clamp(28px,6vw,80px) clamp(40px,5vw,72px) clamp(20px,4vw,60px)",
          }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VP}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-heading font-black leading-[1.04] mb-10"
            style={{ fontSize: "clamp(2.8rem, 4.5vw, 5.5rem)", letterSpacing: "0.02em", wordSpacing: "0.06em" }}
          >
            <span className="text-white">{about.heading_white.trim()}{" "}</span>
            <span className="text-[#f97316]">{about.heading_orange}</span>
          </motion.h2>

          <div className="space-y-6">
            {about.paragraphs.map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VP}
                transition={{ duration: 0.6, delay: 0.08 + i * 0.08, ease: EASE }}
                className="font-body text-[#ffe9e9]"
                style={{ fontSize: "clamp(14px, 1.4vw, 15.5px)", lineHeight: 1.82 }}
              >
                {text}
              </motion.p>
            ))}

            {about.cta_text && about.cta_link && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VP}
                transition={{ duration: 0.6, delay: 0.08 + about.paragraphs.length * 0.08, ease: EASE }}
              >
                <a
                  href={about.cta_link}
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: "#f97316" }}
                >
                  {about.cta_text}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                </a>
              </motion.div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
