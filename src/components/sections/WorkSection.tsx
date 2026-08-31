"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import type { ProjectItem } from "@/src/libs/getProjects";
import { CaseStudyModal, ProjectCard, EASE } from "@/src/components/sections/work/CaseStudy";

/* ── WorkSection (homepage teaser) ──────────────────────────── */
export function WorkSection({ projects }: { projects: ProjectItem[] }) {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  if (projects.length === 0) return null;

  return (
    <section className="relative py-14 lg:py-24 w-full px-4 md:px-8 lg:px-16 xl:px-24 overflow-hidden">
      {/* Ambient glow, matches About/Services sections */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 85% 0%, rgba(249,115,22,0.06) 0%, transparent 70%)" }}
      />

      <AnimatePresence>
        {selected && <CaseStudyModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>

      {/* Header — same scale/pattern as About Us. / What We Do. */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14 md:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }}>
          <p className="font-body uppercase mb-3" style={{ fontSize: 11, letterSpacing: "0.3em", color: "rgba(249,115,22,0.7)", fontWeight: 600 }}>
            Portfolio
          </p>
          <h2 className="font-heading font-black leading-[1.04] tracking-tight" style={{ fontSize: "clamp(2.8rem, 5vw, 5.5rem)" }}>
            <span className="text-white">Our </span>
            <span className="text-[#f97316]">Work.</span>
          </h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15, ease: EASE }}>
          <Link href="/work"
            className="inline-flex items-center gap-2 font-body font-semibold text-sm transition-all group/cta"
            style={{ color: "rgba(255,255,255,0.5)" }}>
            <span className="group-hover/cta:text-white transition-colors">See all work</span>
            <span className="flex items-center justify-center w-8 h-8 rounded-full transition-all group-hover/cta:bg-orange-500 group-hover/cta:text-white"
              style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.5)" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {projects.map((p, i) => (
          <ProjectCard key={p._id} project={p} index={i} onClick={() => setSelected(p)} hideFeaturedBadge />
        ))}
      </div>
    </section>
  );
}
