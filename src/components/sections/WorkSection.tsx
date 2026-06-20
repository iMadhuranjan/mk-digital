"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import type { ProjectItem } from "@/src/libs/getProjects";

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORY_ACCENT: Record<string, string> = {
  SEO:       "#3b82f6",
  Website:   "#a855f7",
  Ecommerce: "#22c55e",
  Branding:  "#ec4899",
  App:       "#eab308",
};
const primaryAccent = (cats: string[]) => CATEGORY_ACCENT[cats[0]] ?? "#f97316";

/* ── Case Study Modal (same as /work page) ──────────────────── */
function CaseStudyModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const [imgIdx, setImgIdx] = useState(0);
  const imgs   = project.images.length > 0 ? project.images : [];
  const accent = primaryAccent(project.categories);

  return (
    <motion.div
      key="backdrop"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[9990] flex items-center justify-center p-4 md:p-8"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(16px)" }}
    >
      <motion.div
        key="box"
        initial={{ opacity: 0, scale: 0.93, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.38, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[90svh] overflow-y-auto rounded-2xl"
        style={{ background: "#111010", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div style={{ height: 3, background: `linear-gradient(to right, ${accent}, transparent)` }} />
        <button onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className="p-5 md:p-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Gallery */}
            {imgs.length > 0 && (
              <div className="flex-shrink-0 lg:w-[55%]">
                <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "16/10", background: "#1a1a1a" }}>
                  <AnimatePresence mode="wait">
                    <motion.img key={imgIdx} src={imgs[imgIdx]} alt={`${project.title} ${imgIdx + 1}`}
                      className="w-full h-full object-cover"
                      initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.3, ease: EASE }} />
                  </AnimatePresence>
                  {imgs.length > 1 && (
                    <>
                      <button onClick={() => setImgIdx((i) => (i - 1 + imgs.length) % imgs.length)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                        style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
                      </button>
                      <button onClick={() => setImgIdx((i) => (i + 1) % imgs.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                        style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
                      </button>
                      <div className="absolute bottom-3 right-3 rounded-full px-2.5 py-1 text-[10px] font-bold text-white" style={{ background: "rgba(0,0,0,0.55)" }}>
                        {imgIdx + 1} / {imgs.length}
                      </div>
                    </>
                  )}
                </div>
                {imgs.length > 1 && (
                  <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                    {imgs.map((url, i) => (
                      <button key={i} onClick={() => setImgIdx(i)}
                        className="shrink-0 w-14 h-10 rounded-lg overflow-hidden cursor-pointer transition-all"
                        style={{ outline: i === imgIdx ? `2px solid ${accent}` : "2px solid transparent", outlineOffset: 1 }}>
                        <img src={url} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Info */}
            <div className="flex-1 min-w-0 flex flex-col gap-5">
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
                  <p className="font-body mt-2" style={{ fontSize: 14, color: "rgba(255,255,255,0.42)", lineHeight: 1.6 }}>{project.tagline}</p>
                )}
              </div>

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

              {project.live_url && (
                <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 self-start rounded-full px-5 py-2.5 font-body font-bold text-white text-sm transition-all hover:scale-105"
                  style={{ background: "linear-gradient(135deg,#ff8c38,#e05c00)", boxShadow: "0 8px 24px rgba(249,115,22,0.3)" }}>
                  View Live Site
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                </a>
              )}
            </div>
          </div>

          {project.about && (
            <div className="mt-6 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="font-body mb-3" style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", fontWeight: 600 }}>About This Project</p>
              <p className="font-body whitespace-pre-wrap" style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.85 }}>{project.about}</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Featured Project Card ──────────────────────────────────── */
function FeaturedCard({ project, index, onClick }: { project: ProjectItem; index: number; onClick: () => void }) {
  const accent = primaryAccent(project.categories);
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: EASE }}
      className="group cursor-pointer rounded-2xl overflow-hidden flex flex-col"
      style={{ background: "#141212", border: "1px solid rgba(255,255,255,0.07)" }}
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
        {project.featured_image ? (
          <img src={project.featured_image} alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg,${accent}11,${accent}06)` }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1" opacity={0.3}>
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>
        )}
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
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-heading font-black text-white leading-tight" style={{ fontSize: "1.1rem", wordSpacing: "0.08em" }}>
            {project.title}
          </h3>
          {project.tagline && (
            <p className="font-body mt-1.5 line-clamp-2" style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.6 }}>
              {project.tagline}
            </p>
          )}
        </div>
        {project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
            {project.tech_stack.slice(0, 4).map((tag) => (
              <span key={tag} className="inline-block rounded-full px-2.5 py-0.5 font-body text-[10px] font-semibold"
                style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.08)" }}>
                {tag}
              </span>
            ))}
            {project.tech_stack.length > 4 && (
              <span className="inline-block rounded-full px-2.5 py-0.5 font-body text-[10px]"
                style={{ color: "rgba(255,255,255,0.3)" }}>
                +{project.tech_stack.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ── WorkSection (homepage) ─────────────────────────────────── */
export function WorkSection({ projects }: { projects: ProjectItem[] }) {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  if (projects.length === 0) return null;

  return (
    <section className="py-10 lg:py-20 w-full px-4 md:px-8 lg:px-16 xl:px-24">
      <AnimatePresence>
        {selected && <CaseStudyModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.55, ease: EASE }}>
          <p className="font-body mb-3" style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(249,115,22,0.7)", fontWeight: 600 }}>
            Our Work
          </p>
          <h2 className="font-heading font-black text-white" style={{ fontSize: "clamp(2rem,4vw,3.2rem)", lineHeight: 1.08, letterSpacing: "-0.02em", wordSpacing: "0.14em" }}>
            Results we&apos;re <span style={{ color: "#f97316" }}>proud of</span>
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
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {projects.map((p, i) => (
          <FeaturedCard key={p._id} project={p} index={i} onClick={() => setSelected(p)} />
        ))}
      </div>
    </section>
  );
}
