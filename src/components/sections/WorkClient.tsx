"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ProjectItem } from "@/src/libs/getProjects";

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORY_ACCENT: Record<string, string> = {
  SEO:        "#3b82f6",
  Website:    "#a855f7",
  Ecommerce:  "#22c55e",
  Branding:   "#ec4899",
  App:        "#eab308",
};
const primaryAccent = (cats: string[]) => CATEGORY_ACCENT[cats[0]] ?? "#f97316";

/* ── Case Study Modal ──────────────────────────────────────── */
function CaseStudyModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const [imgIdx, setImgIdx] = useState(0);
  const imgs = project.images.length > 0 ? project.images : [];

  const prev = useCallback(() => setImgIdx((i) => (i - 1 + imgs.length) % imgs.length), [imgs.length]);
  const next = useCallback(() => setImgIdx((i) => (i + 1) % imgs.length), [imgs.length]);

  const accent = primaryAccent(project.categories);

  return (
    <motion.div
      key="modal-backdrop"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[9990] flex items-center justify-center p-4 md:p-8"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(16px)" }}
    >
      <motion.div
        key="modal-box"
        initial={{ opacity: 0, scale: 0.93, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.38, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[90svh] overflow-y-auto rounded-2xl"
        style={{ background: "#111010", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        {/* Top accent line */}
        <div style={{ height: 3, background: `linear-gradient(to right, ${accent}, transparent)` }} />

        {/* Close */}
        <button onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className="p-5 md:p-8">
          {/* Top: gallery (left) + info (right) */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">

            {/* Image gallery */}
            {imgs.length > 0 && (
              <div className="flex-shrink-0 lg:w-[55%]">
                <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "16/10", background: "#1a1a1a" }}>
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={imgIdx}
                      src={imgs[imgIdx]}
                      alt={`${project.title} screenshot ${imgIdx + 1}`}
                      className="w-full h-full object-cover"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    />
                  </AnimatePresence>

                  {imgs.length > 1 && (
                    <>
                      <button onClick={prev}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                        style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
                      </button>
                      <button onClick={next}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                        style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
                      </button>
                      {/* Counter */}
                      <div className="absolute bottom-3 right-3 rounded-full px-2.5 py-1 text-[10px] font-bold text-white" style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)" }}>
                        {imgIdx + 1} / {imgs.length}
                      </div>
                    </>
                  )}
                </div>

                {/* Thumbnail strip */}
                {imgs.length > 1 && (
                  <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                    {imgs.map((url, i) => (
                      <button key={i} onClick={() => setImgIdx(i)}
                        className="shrink-0 w-14 h-10 rounded-lg overflow-hidden transition-all cursor-pointer"
                        style={{ outline: i === imgIdx ? `2px solid ${accent}` : "2px solid transparent", outlineOffset: 1 }}>
                        <img src={url} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Info panel */}
            <div className="flex-1 min-w-0 flex flex-col gap-5">
              {/* Category + title */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.categories.map((cat) => {
                    const a = CATEGORY_ACCENT[cat] ?? "#f97316";
                    return (
                      <span key={cat} className="inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest"
                        style={{ background: `${a}22`, color: a, border: `1px solid ${a}44` }}>
                        {cat}
                      </span>
                    );
                  })}
                </div>
                <h2 className="font-heading font-black text-white leading-tight" style={{ fontSize: "clamp(1.4rem,3vw,2rem)", wordSpacing: "0.1em" }}>
                  {project.title}
                </h2>
                {project.tagline && (
                  <p className="font-body mt-2" style={{ fontSize: 14, color: "rgba(255,255,255,0.42)", lineHeight: 1.6 }}>
                    {project.tagline}
                  </p>
                )}
              </div>

              {/* Results / Metrics */}
              {project.results.filter((r) => r.value).length > 0 && (
                <div className="grid grid-cols-2 gap-3">
                  {project.results.filter((r) => r.value).map((r, i) => (
                    <div key={i} className="rounded-xl p-3.5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                      <p className="font-heading font-black" style={{ fontSize: "1.5rem", color: "#f97316", lineHeight: 1 }}>{r.value}</p>
                      <p className="font-body mt-1" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{r.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech Stack */}
              {project.tech_stack.length > 0 && (
                <div>
                  <p className="font-body mb-2.5" style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", fontWeight: 600 }}>Tech & Keywords</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech_stack.map((tag) => (
                      <span key={tag} className="inline-block rounded-full px-3 py-1 font-body text-[11px] font-semibold"
                        style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)", color: "#f97316" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Live URL */}
              {project.live_url && (
                <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 self-start rounded-full px-5 py-2.5 font-body font-bold text-white text-sm transition-all hover:scale-105 active:scale-95"
                  style={{ background: "linear-gradient(135deg,#ff8c38,#e05c00)", boxShadow: "0 8px 24px rgba(249,115,22,0.3)" }}>
                  View Live Site
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                </a>
              )}
            </div>
          </div>

          {/* About — full width */}
          {project.about && (
            <div className="mt-6 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="font-body mb-3" style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", fontWeight: 600 }}>About This Project</p>
              <p className="font-body whitespace-pre-wrap" style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.85 }}>
                {project.about}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Project Card ──────────────────────────────────────────── */
function ProjectCard({ project, index, onClick }: { project: ProjectItem; index: number; onClick: () => void }) {
  const accent = primaryAccent(project.categories);

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: EASE }}
      layout
      className="group cursor-pointer rounded-2xl overflow-hidden flex flex-col"
      style={{ background: "#141212", border: "1px solid rgba(255,255,255,0.07)" }}
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
        {project.featured_image ? (
          <img
            src={project.featured_image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${accent}11, ${accent}06)` }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1" opacity={0.3}>
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>
        )}

        {/* Category badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1">
          {project.categories.map((cat) => {
            const a = CATEGORY_ACCENT[cat] ?? "#f97316";
            return (
              <span key={cat} className="inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm"
                style={{ background: `${a}22`, color: a, border: `1px solid ${a}55` }}>
                {cat}
              </span>
            );
          })}
        </div>

        {/* Featured star */}
        {project.is_featured && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[9px] font-bold backdrop-blur-sm" style={{ background: "rgba(249,115,22,0.2)", color: "#f97316", border: "1px solid rgba(249,115,22,0.4)" }}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-heading font-black text-white leading-tight" style={{ fontSize: "1.15rem", wordSpacing: "0.08em" }}>
            {project.title}
          </h3>
          {project.tagline && (
            <p className="font-body mt-1.5 line-clamp-2" style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.6 }}>
              {project.tagline}
            </p>
          )}
        </div>

        {/* Tech tags */}
        {project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
            {project.tech_stack.slice(0, 4).map((tag) => (
              <span key={tag} className="inline-block rounded-full px-2.5 py-0.5 font-body text-[10px] font-semibold"
                style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.08)" }}>
                {tag}
              </span>
            ))}
            {project.tech_stack.length > 4 && (
              <span className="inline-block rounded-full px-2.5 py-0.5 font-body text-[10px] font-semibold"
                style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.3)" }}>
                +{project.tech_stack.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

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
    <main style={{ background: "#0a0a0a", minHeight: "100vh" }}>
      {/* Modal */}
      <AnimatePresence>
        {selected && <CaseStudyModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>

      <div className="w-full px-4 md:px-8 lg:px-16 xl:px-24 py-32">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-14">
          <p className="font-body mb-4" style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(249,115,22,0.7)", fontWeight: 600 }}>
            Portfolio
          </p>
          <h1 className="font-heading font-black text-white mb-5" style={{ fontSize: "clamp(2.4rem,5vw,4rem)", lineHeight: 1.05, letterSpacing: "-0.02em", wordSpacing: "0.12em" }}>
            Work that speaks <span style={{ color: "#f97316" }}>for itself</span>
          </h1>
          <p className="font-body" style={{ fontSize: 16, color: "rgba(255,255,255,0.38)", lineHeight: 1.7, maxWidth: 480 }}>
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
