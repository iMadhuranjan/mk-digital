"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ProjectItem } from "@/src/libs/getProjects";
import { CaseStudyModal, ProjectCard, EASE } from "@/src/components/sections/work/CaseStudy";

/* ── Filter Tabs ───────────────────────────────────────────── */
const ALL = "All";

function FilterTabs({ categories, active, onChange }: { categories: string[]; active: string; onChange: (c: string) => void }) {
  const tabs = [ALL, ...categories];
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <button key={tab} onClick={() => onChange(tab)}
          className="relative rounded-full px-4 py-1.5 font-body text-sm font-semibold transition-colors cursor-pointer"
          style={{ color: active === tab ? "#fff" : "rgba(255,255,255,0.4)" }}>
          {active === tab && (
            <motion.div layoutId="filter-pill" className="absolute inset-0 rounded-full"
              style={{ background: "rgba(249,115,22,0.18)", border: "1px solid rgba(249,115,22,0.35)" }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }} />
          )}
          <span className="relative z-10">{tab}</span>
        </button>
      ))}
    </div>
  );
}

/* ── Main WorkClient ───────────────────────────────────────── */
export default function WorkClient({ projects }: { projects: ProjectItem[] }) {
  const [activeFilter, setActiveFilter] = useState(ALL);
  const [selected, setSelected]         = useState<ProjectItem | null>(null);

  const categories = [...new Set(projects.flatMap((p) => p.categories))];
  const filtered   = activeFilter === ALL ? projects : projects.filter((p) => p.categories.includes(activeFilter));

  return (
    <main className="relative overflow-hidden" style={{ background: "#0a0a0a", minHeight: "100vh" }}>
      {/* Ambient glow, matches other sections */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 45% at 85% 0%, rgba(249,115,22,0.07) 0%, transparent 70%)" }}
      />

      {/* Modal */}
      <AnimatePresence>
        {selected && <CaseStudyModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>

      <div className="relative z-10 w-full px-4 md:px-8 lg:px-16 xl:px-24 py-32">

        {/* Section header — same scale/pattern as About Us. / What We Do. */}
        <motion.div
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-14">
          <p className="font-body mb-4" style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(249,115,22,0.7)", fontWeight: 600 }}>
            Portfolio
          </p>
          <h1 className="font-heading font-black text-white mb-5 tracking-tight" style={{ fontSize: "clamp(2.8rem, 5vw, 5.5rem)", lineHeight: 1.04 }}>
            Work that speaks <span style={{ color: "#f97316" }}>for itself</span>
          </h1>
          <p className="font-body" style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, maxWidth: 480 }}>
            Real projects. Real results. Click any project to see the full case study.
          </p>
        </motion.div>

        {/* Filter */}
        {categories.length > 1 && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
            className="mb-10">
            <FilterTabs categories={categories} active={activeFilter} onChange={setActiveFilter} />
          </motion.div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="font-body" style={{ color: "rgba(255,255,255,0.25)", fontSize: 15 }}>No projects yet in this category.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProjectCard key={p._id} project={p} index={i} onClick={() => setSelected(p)} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </main>
  );
}
