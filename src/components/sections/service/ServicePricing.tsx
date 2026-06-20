"use client";

import { motion } from "framer-motion";
import { EASE, VP, Label } from "./shared";
import type { ServicePageData } from "@/src/libs/getServicePage";

interface Props {
  page: ServicePageData;
  onPlan: (plan: string) => void;
}

export function ServicePricing({ page, onPlan }: Props) {
  if (!page.pricing_tiers?.length) return null;

  const colClass =
    page.pricing_tiers.length === 1 ? "max-w-sm mx-auto"
    : page.pricing_tiers.length === 2 ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto"
    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="pricing" className="py-10 lg:py-20" style={{ background: "#070707" }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 lg:px-0">

        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={VP} transition={{ duration: 0.65, ease: EASE }}
          className="text-center mb-14">
          <Label text="Pricing" />
          <h2 className="font-heading font-black tracking-tight leading-tight mb-3"
            style={{ fontSize: "clamp(2rem,3.6vw,3.6rem)", color: "#fff", letterSpacing: "-0.022em", wordSpacing: "0.14em" }}>
            {page.pricing_heading || "Simple, Transparent Pricing"}
          </h2>
          <p className="font-body" style={{ fontSize: 15, color: "rgba(255,255,255,0.32)", maxWidth: 360, margin: "0 auto", lineHeight: 1.75 }}>
            No hidden fees. No surprises. Pick the plan that fits.
          </p>
        </motion.div>

        <div className={`grid gap-5 ${colClass}`}>
          {page.pricing_tiers.map((tier, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={VP} transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
              className="relative flex flex-col overflow-hidden"
              style={{
                background: tier.is_recommended
                  ? "rgba(249,115,22,0.08)"
                  : "rgba(255,255,255,0.05)",
                border: tier.is_recommended
                  ? "1.5px solid rgba(249,115,22,0.45)"
                  : "1px solid rgba(255,255,255,0.13)",
                borderRadius: 20,
                padding: 28,
                boxShadow: tier.is_recommended
                  ? "0 0 70px rgba(249,115,22,0.12), inset 0 1px 0 rgba(249,115,22,0.08)"
                  : "inset 0 1px 0 rgba(255,255,255,0.04)",
              }}>

              {tier.is_recommended && (
                <div style={{ position: "absolute", top: 0, right: 0, background: "linear-gradient(135deg,#ff8c38,#e05c00)", padding: "5px 18px", borderBottomLeftRadius: 14, fontSize: 9.5, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, color: "#fff", fontFamily: "var(--font-body)" }}>
                  Recommended
                </div>
              )}

              <h3 className="font-heading font-black mb-5"
                style={{ fontSize: "1.1rem", color: tier.is_recommended ? "#fff" : "rgba(255,255,255,0.85)" }}>
                {tier.name}
              </h3>

              <div className="mb-6">
                {tier.old_price && (
                  <p className="font-body line-through mb-0.5" style={{ fontSize: 13, color: "rgba(255,255,255,0.28)" }}>
                    {tier.old_price}
                  </p>
                )}
                <p className="font-body mb-1" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)" }}>
                  Starting at
                </p>
                <div className="flex items-end gap-2">
                  <span className="font-heading font-black" style={{ fontSize: "clamp(2.2rem,3.5vw,2.9rem)", color: tier.is_recommended ? "#f97316" : "rgba(255,255,255,0.9)", lineHeight: 1 }}>
                    {tier.price}
                  </span>
                  {tier.price_note && (
                    <span className="font-body mb-1" style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{tier.price_note}</span>
                  )}
                </div>
              </div>

              <div style={{ height: 1, background: tier.is_recommended ? "rgba(249,115,22,0.18)" : "rgba(255,255,255,0.08)", marginBottom: 22 }} />

              <ul className="flex flex-col gap-3.5 flex-1 mb-8">
                {tier.features.filter(Boolean).map((f, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <svg width={14} height={14} viewBox="0 0 24 24" fill="none"
                      stroke={tier.is_recommended ? "#f97316" : "rgba(255,255,255,0.45)"}
                      strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
                      style={{ flexShrink: 0, marginTop: 2 }}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span className="font-body" style={{ fontSize: 13.5, color: tier.is_recommended ? "rgba(255,255,255,0.68)" : "rgba(255,255,255,0.55)", lineHeight: 1.55 }}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <button onClick={() => onPlan(tier.name)}
                className="w-full cursor-pointer font-body font-bold rounded-xl py-3.5 text-[14px] transition-all duration-200 hover:opacity-90"
                style={tier.is_recommended
                  ? { background: "linear-gradient(135deg,#ff8c38,#e05c00)", color: "#fff", border: "none", boxShadow: "0 8px 30px rgba(249,115,22,0.3)" }
                  : { background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.75)", border: "1px solid rgba(255,255,255,0.15)" }}>
                {tier.cta_label || "Get Started"}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
