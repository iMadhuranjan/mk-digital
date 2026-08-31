"use client";

import { motion } from "framer-motion";
import { EASE, BeamBorder } from "./shared";
import { MobileStats } from "@/src/components/ui/MobileStats";
import SideRays from "@/components/SideRays";
import type { ServicePageData } from "@/src/libs/getServicePage";
import type { HeroStat } from "@/src/libs/getHero";

interface Props {
  page: ServicePageData;
  whatsappHref: string;
  stats: HeroStat[];
}

export function ServiceHero({ page, whatsappHref, stats }: Props) {
  function scrollToPricing() {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section 
      className="relative flex flex-col justify-center overflow-hidden" 
      style={{ 
        minHeight: "90svh", 
        background: "#070707",
        position: "relative",
      }}
    >
      {/* Premium gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute rounded-full blur-[120px] opacity-40"
          style={{
            width: "600px",
            height: "600px",
            top: "-10%",
            right: "-5%",
            background: "radial-gradient(circle, rgba(249,115,22,0.15), transparent 70%)",
          }}
        />
        <div 
          className="absolute rounded-full blur-[100px] opacity-30"
          style={{
            width: "400px",
            height: "400px",
            bottom: "-10%",
            left: "-5%",
            background: "radial-gradient(circle, rgba(249,115,22,0.08), transparent 70%)",
          }}
        />
      </div>

      {/* Refined background grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-50" 
        style={{
          backgroundImage: `
            linear-gradient(rgba(249,115,22,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(249,115,22,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 70%)",
        }} 
      />

      {/* Subtle noise texture */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: "256px 256px",
        }}
      />

      {/* Left glow - refined */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{ 
          background: "radial-gradient(ellipse 50% 60% at 5% 50%, rgba(249,115,22,0.06) 0%, transparent 60%)" 
        }} 
      />

      {/* Bottom fade - smoother */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: 200,
          background: "linear-gradient(to top, #070707 20%, transparent 100%)"
        }}
      />

      {/* Side ray — right side only, desktop only (skip the WebGL cost + clutter on mobile) */}
      <div className="absolute inset-0 pointer-events-none hidden md:block" style={{ zIndex: 2 }}>
        <SideRays
          speed={2.5}
          rayColor1="#EAB308"
          rayColor2="#F97316"
          intensity={2}
          spread={2}
          origin="top-right"
          tilt={0}
          saturation={1.5}
          blend={0.75}
          falloff={1.6}
          opacity={1}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-12 lg:px-0 pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-20 lg:pb-28">
        {/* Badge with glow effect */}
        {page.hero_badge && (
          <motion.div 
            initial={{ opacity: 0, y: -12 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full mb-6 sm:mb-10 relative group"
            style={{
              background: "rgba(249,115,22,0.06)",
              border: "1px solid rgba(249,115,22,0.15)",
              padding: "8px 22px",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              boxShadow: "0 0 24px rgba(249,115,22,0.06)",
            }}
          >
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ 
                width: 6, 
                height: 6, 
                borderRadius: "50%", 
                background: "#f97316", 
                display: "inline-block", 
                flexShrink: 0,
                boxShadow: "0 0 12px rgba(249,115,22,0.4)",
              }} 
            />
            <span 
              className="font-body font-semibold tracking-[0.2em]"
              style={{ 
                fontSize: 11, 
                letterSpacing: "0.2em", 
                textTransform: "uppercase", 
                color: "#f97316",
              }}
            >
              {page.hero_badge}
            </span>
          </motion.div>
        )}

        {/* Heading with refined typography */}
        <motion.h1
          initial={{ opacity: 0, y: 44 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
          className="font-heading font-black tracking-tight mb-4 sm:mb-6"
          style={{
            fontSize: "clamp(2.3rem,4.8vw,4.8rem)",
            lineHeight: 1.08,
            color: "#fff",
            letterSpacing: "-0.01em",
            wordSpacing: "0.14em",
            maxWidth: "18ch",
          }}
        >
          {page.hero_heading}
        </motion.h1>

        {/* Subtext with improved readability */}
        {page.hero_subtext && (
          <motion.p
            initial={{ opacity: 0, y: 22 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
            className="font-body mb-8 sm:mb-12"
            style={{
              fontSize: "clamp(15.5px,1.3vw,18px)",
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.75,
              maxWidth: 720,
              fontWeight: 400,
            }}
          >
            {page.hero_subtext}
          </motion.p>
        )}

        {/* CTAs with refined styling */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.44, ease: EASE }}
          className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4"
        >
          <BeamBorder>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative z-10 font-body font-bold rounded-full cursor-pointer inline-flex items-center gap-3 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-[14px] sm:text-[15px]"
              style={{
                background: "linear-gradient(135deg, #f97316, #ea580c)",
                padding: "6px 6px 6px 24px",
                color: "#fff",
                border: "none",
                boxShadow: "0 4px 20px rgba(249,115,22,0.35), inset 0 1px 0 rgba(255,255,255,0.2)",
                position: "relative",
              }}
            >
              {page.hero_cta_label || "Get a Free Quote"}
              <span
                className="inline-flex items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5"
                style={{ width: 32, height: 32, background: "rgba(255,255,255,0.18)", flexShrink: 0 }}
              >
                <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </span>
            </a>
          </BeamBorder>

          {page.pricing_tiers?.length > 0 && (
            <button
              onClick={scrollToPricing}
              className="group font-body font-semibold cursor-pointer inline-flex items-center gap-3 rounded-full transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] hover:border-orange-400/50 hover:bg-white/8 text-[13px] sm:text-[14px]"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1.5px solid rgba(249,115,22,0.3)",
                padding: "6px 6px 6px 22px",
                color: "rgba(255,255,255,0.88)",
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)",
              }}
            >
              View Pricing
              <span
                className="inline-flex items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-y-0.5"
                style={{ width: 28, height: 28, background: "rgba(249,115,22,0.16)", flexShrink: 0 }}
              >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <polyline points="5 12 12 19 19 12"/>
                </svg>
              </span>
            </button>
          )}
        </motion.div>

        <MobileStats stats={stats} />

      </div>
    </section>
  );
}