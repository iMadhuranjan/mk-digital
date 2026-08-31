"use client";

import { motion } from "framer-motion";
import { EASE, VP, Label } from "./shared";
import type { ServicePageData } from "@/src/libs/getServicePage";

interface Props {
  page: ServicePageData;
  getPlanHref: (plan: string) => string;
}

export function ServicePricing({ page, getPlanHref }: Props) {
  if (!page.pricing_tiers?.length) return null;

  const colClass =
    page.pricing_tiers.length === 1 ? "max-w-sm mx-auto"
    : page.pricing_tiers.length === 2 ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto"
    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto";

  return (
    <section id="pricing" className="py-10 lg:py-20" style={{ background: "#070707" }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 lg:px-0">

        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={VP} transition={{ duration: 0.65, ease: EASE }}
          className="text-center mb-14">
          <Label text="Pricing" />
          <h2 className="font-heading font-black tracking-tight mb-3"
            style={{ fontSize: "clamp(2.1rem,3.8vw,3.7rem)", lineHeight: 1.3, color: "#fff", letterSpacing: "-0.022em", wordSpacing: "0.14em" }}>
            {page.pricing_heading || "Simple, Transparent Pricing"}
          </h2>
          <p className="font-body" style={{ fontSize: 15, color: "rgba(255,255,255,0.62)", maxWidth: 360, margin: "0 auto", lineHeight: 1.75 }}>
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
                  : "rgba(249,115,22,0.035)",
                border: tier.is_recommended
                  ? "1.5px solid rgba(249,115,22,0.45)"
                  : "1px solid rgba(249,115,22,0.22)",
                borderRadius: 20,
                padding: 28,
                boxShadow: tier.is_recommended
                  ? "0 0 70px rgba(249,115,22,0.12), inset 0 1px 0 rgba(249,115,22,0.08)"
                  : "0 0 40px rgba(249,115,22,0.05), inset 0 1px 0 rgba(249,115,22,0.05)",
              }} >

              {tier.is_recommended && (
                <div style={{ position: "absolute", top: 0, right: 0, background: "linear-gradient(135deg,#ff8c38,#e05c00)", padding: "5px 18px", borderBottomLeftRadius: 14, fontSize: 9.5, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, color: "#fff", fontFamily: "var(--font-body)" }}>
                  Recommended
                </div>
              )}

              <h3 className="font-heading font-black mb-5"
                style={{ fontSize: "1.1rem", color: "#fff" }}>
                {tier.name}
              </h3>

              <div className="mb-6">
                {tier.old_price && (
                  <p className="font-body line-through mb-0.5" style={{ fontSize: 13, color: "rgba(255,255,255,0.45)" }}>
                    {tier.old_price}
                  </p>
                )}
                <p className="font-body mb-1" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>
                  Starting at
                </p>
                <div className="flex items-end gap-2">
                  <span className="font-heading font-black" style={{ fontSize: "clamp(2rem,3.1vw,2.6rem)", color: tier.is_recommended ? "#f97316" : "rgba(249,115,22,0.8)", lineHeight: 1 }}>
                    {tier.price}
                  </span>
                  {tier.price_note && (
                    <span className="font-body mb-1" style={{ fontSize: 12, color: "rgba(255,255,255,0.55)" }}>{tier.price_note}</span>
                  )}
                </div>
              </div>

              <div style={{ height: 1, background: tier.is_recommended ? "rgba(249,115,22,0.18)" : "rgba(249,115,22,0.12)", marginBottom: 22 }} />

              <ul className="flex flex-col gap-3.5 flex-1 mb-8">
                {(tier.features ?? []).filter(Boolean).map((f, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <svg width={14} height={14} viewBox="0 0 24 24" fill="none"
                      stroke={tier.is_recommended ? "#f97316" : "rgba(249,115,22,0.6)"}
                      strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
                      style={{ flexShrink: 0, marginTop: 2 }}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span className="font-body" style={{ fontSize: 14.5, color: "rgba(255,255,255,0.82)", lineHeight: 1.6 }}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a href={getPlanHref(tier.name)} target="_blank" rel="noopener noreferrer"
                className="w-full block text-center cursor-pointer font-body font-bold rounded-xl py-3.5 text-[14px] transition-all duration-200 hover:scale-[1.015] active:scale-[0.985]"
                style={tier.is_recommended
                  ? { background: "linear-gradient(135deg,#ff8c38,#e05c00)", color: "#fff", border: "none", boxShadow: "0 8px 30px rgba(249,115,22,0.3)" }
                  : { background: "rgba(249,115,22,0.14)", color: "#fff", border: "1px solid rgba(249,115,22,0.35)" }}>
                {tier.cta_label || "Get Started"}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
