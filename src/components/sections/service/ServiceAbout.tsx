"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { EASE, VP, Label } from "./shared";
import type { ServicePageData } from "@/src/libs/getServicePage";

interface Props {
  page: ServicePageData;
  whatsappHref: string;
}

export function ServiceAbout({ page, whatsappHref }: Props) {
  if (!page.about_heading && !page.about_body) return null;

  return (
    <section className="py-10 lg:py-20" style={{ background: "#0a0a0a" }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10 lg:gap-16 items-center">

          {/* LEFT — text from DB only */}
          <motion.div
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={VP} transition={{ duration: 0.7, ease: EASE }}>

            <Label text="About this service" />

            {page.about_heading && (
              <h2 className="font-heading font-black tracking-tight leading-tight mb-6"
                style={{ fontSize: "clamp(1.9rem,3.2vw,3.4rem)", color: "#fff", letterSpacing: "-0.022em", wordSpacing: "0.14em" }}>
                {page.about_heading}
              </h2>
            )}

            {page.about_body && (
              <p className="font-body mb-8"
                style={{ fontSize: 15.5, color: "rgba(255,255,255,0.72)", lineHeight: 1.9 }}>
                {page.about_body}
              </p>
            )}

            <a href={whatsappHref} target="_blank" rel="noopener noreferrer"
              className="group font-body font-semibold inline-flex items-center gap-3 cursor-pointer rounded-full transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                color: "#fff", fontSize: 14,
                background: "rgba(249,115,22,0.1)",
                border: "1.5px solid rgba(249,115,22,0.3)",
                padding: "6px 6px 6px 20px",
              }}>
              Get a free consultation
              <span
                className="inline-flex items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5"
                style={{ width: 28, height: 28, background: "rgba(249,115,22,0.22)", flexShrink: 0 }}
              >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </span>
            </a>
          </motion.div>

          {/* RIGHT — image, admin-managed via ServicePage.about_image */}
          <motion.div
            initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={VP} transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="block group">
            <div className="relative w-full transition-transform duration-500 group-hover:scale-[1.015]" style={{ aspectRatio: "1/1" }}>
              {page.about_image ? (
                <div style={{ position: "absolute", inset: 0, borderRadius: 20, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.4)" }}>
                  <Image
                    src={page.about_image}
                    alt={page.about_heading || "About this service"}
                    fill
                    sizes="(max-width: 1024px) 80vw, 32vw"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
              ) : (
                <div style={{ position: "absolute", inset: 0, borderRadius: 20, background: "linear-gradient(145deg,#181818,#0f0f0f)", border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.4)" }}>
                  <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 25%, rgba(249,115,22,0.1), transparent 55%)" }} />
                  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(249,115,22,0.08)", border: "1.5px solid rgba(249,115,22,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                      </svg>
                    </div>
                    <span className="font-body" style={{ fontSize: 10, color: "rgba(255,255,255,0.15)", letterSpacing: "0.06em" }}>
                      Image
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
