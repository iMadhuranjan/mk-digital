"use client";

import { motion } from "framer-motion";
import { EASE, VP, Label } from "./shared";
import type { ServicePageData } from "@/src/libs/getServicePage";

interface Props {
  page: ServicePageData;
}

export function ServiceProcess({ page }: Props) {
  if (!page.process_steps?.length) return null;

  return (
    <section className="py-10 lg:py-20" style={{ background: "#0a0a0a" }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 lg:px-0">

        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={VP} transition={{ duration: 0.65, ease: EASE }}
          className="mb-14">
          <Label text="Our process" />
          <h2 className="font-heading font-black tracking-tight leading-tight"
            style={{ fontSize: "clamp(2rem,3.6vw,3.6rem)", color: "#fff", letterSpacing: "-0.022em", wordSpacing: "0.14em" }}>
            {page.process_heading || "How We Do It"}
          </h2>
        </motion.div>

        {/* Mobile: single continuous timeline */}
        <div className="lg:hidden flex flex-col">
          <StepList steps={page.process_steps} indexOffset={0} />
        </div>

        {/* Desktop: 2 columns side by side */}
        <div className="hidden lg:grid lg:grid-cols-2 lg:gap-x-16">
          <StepList steps={page.process_steps.slice(0, Math.ceil(page.process_steps.length / 2))} indexOffset={0} />
          <StepList steps={page.process_steps.slice(Math.ceil(page.process_steps.length / 2))} indexOffset={Math.ceil(page.process_steps.length / 2)} />
        </div>

      </div>
    </section>
  );
}

function StepList({ steps, indexOffset }: { steps: ServicePageData["process_steps"]; indexOffset: number }) {
  return (
    <div className="flex flex-col">
      {steps.map((step, i) => {
        const globalIndex = indexOffset + i;
        const isLast = i === steps.length - 1;
        return (
          <motion.div
            key={globalIndex}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VP}
            transition={{ duration: 0.6, ease: EASE, delay: Math.min(globalIndex * 0.08, 0.36) }}
            className="flex gap-5">

            <div className="flex flex-col items-center" style={{ width: 40, flexShrink: 0 }}>
              <div style={{
                width: 40, height: 40, borderRadius: "50%",
                background: "rgba(249,115,22,0.09)", border: "1.5px solid rgba(249,115,22,0.35)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <span className="font-heading font-black" style={{ fontSize: 11, color: "#f97316", letterSpacing: "0.04em" }}>
                  {String(globalIndex + 1).padStart(2, "0")}
                </span>
              </div>
              {!isLast && (
                <div style={{ width: 1.5, flex: 1, minHeight: 40, background: "linear-gradient(to bottom, rgba(249,115,22,0.25), rgba(249,115,22,0.05))", marginTop: 5 }} />
              )}
            </div>

            <div style={{ paddingBottom: isLast ? 0 : 36, paddingTop: 6 }}>
              <h3 className="font-heading font-black text-white mb-1.5"
                style={{ fontSize: "1rem", letterSpacing: "-0.01em" }}>
                {step.title}
              </h3>
              <p className="font-body"
                style={{ fontSize: 14, color: "rgba(255,255,255,0.36)", lineHeight: 1.78 }}>
                {step.description}
              </p>
            </div>

          </motion.div>
        );
      })}
    </div>
  );
}
