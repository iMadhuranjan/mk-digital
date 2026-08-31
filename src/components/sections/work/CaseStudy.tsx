"use client";

import { useState, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import type { ProjectItem } from "@/src/libs/getProjects";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const CATEGORY_ACCENT: Record<string, string> = {
  SEO:       "#3b82f6",
  Website:   "#a855f7",
  Ecommerce: "#22c55e",
  Branding:  "#ec4899",
  App:       "#eab308",
};
export const primaryAccent = (cats: string[]) => CATEGORY_ACCENT[cats[0]] ?? "#f97316";

/* ── Case Study — full-screen takeover, shared by homepage teaser + /work page ── */
export function CaseStudyModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const [imgIdx, setImgIdx] = useState(0);
  const imgs    = project.images.length > 0 ? project.images : (project.featured_image ? [project.featured_image] : []);
  const accent  = primaryAccent(project.categories);
  const results = project.results.filter((r) => r.value);

  const prev = useCallback(() => setImgIdx((i) => (i - 1 + imgs.length) % imgs.length), [imgs.length]);
  const next = useCallback(() => setImgIdx((i) => (i + 1) % imgs.length), [imgs.length]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      key="case-study"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ duration: 0.5, ease: EASE }}
      className="fixed inset-0 z-9990 overflow-y-auto"
      style={{ background: "#0a0a0a" }}
    >
      {/* Sticky top bar — always reachable, feels like a dedicated page */}
      <div
        className="sticky top-0 z-10 flex items-center justify-between gap-4 px-4 sm:px-8 py-3.5"
        style={{ background: "rgba(10,10,10,0.82)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <button
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full pl-2.5 pr-4 py-2 font-body text-sm font-semibold text-white cursor-pointer transition-colors hover:bg-white/10"
        >
          <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.08)" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
          </span>
          Back
        </button>

        {project.live_url && (
          <a href={project.live_url} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 font-body font-bold text-white text-[13px] sm:text-sm transition-transform hover:scale-105 active:scale-95"
            style={{ background: "linear-gradient(135deg,#ff8c38,#e05c00)", boxShadow: "0 6px 20px rgba(249,115,22,0.3)" }}>
            View Live Site
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
          </a>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
        className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-14"
      >
        {/* Category + title */}
        <div className="flex flex-wrap gap-1.5 mb-4">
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
        <h2 className="font-heading font-black text-white leading-[1.02] mb-4"
          style={{ fontSize: "clamp(2rem,4.5vw,3.6rem)" }}>
          {project.title}
        </h2>
        {project.tagline && (
          <p className="font-body mb-10" style={{ fontSize: 16, color: "rgba(255,255,255,0.65)", lineHeight: 1.7, maxWidth: 640 }}>
            {project.tagline}
          </p>
        )}

        {/* Gallery */}
        {imgs.length > 0 && (
          <div className="mb-10">
            <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "16/9", background: "#161616" }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={imgIdx}
                  src={imgs[imgIdx]}
                  alt={`${project.title} ${imgIdx + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                />
              </AnimatePresence>

              {imgs.length > 1 && (
                <>
                  <button onClick={prev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
                    style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
                  </button>
                  <button onClick={next}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
                    style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
                  </button>
                  <div className="absolute bottom-4 right-4 rounded-full px-2.5 py-1 text-[10px] font-bold text-white" style={{ background: "rgba(0,0,0,0.55)" }}>
                    {imgIdx + 1} / {imgs.length}
                  </div>
                </>
              )}
            </div>

            {imgs.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                {imgs.map((url, i) => (
                  <button key={i} onClick={() => setImgIdx(i)}
                    className="shrink-0 w-20 h-13 rounded-lg overflow-hidden cursor-pointer transition-all"
                    style={{ outline: i === imgIdx ? `2px solid ${accent}` : "2px solid transparent", outlineOffset: 1, opacity: i === imgIdx ? 1 : 0.5 }}>
                    <img src={url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-16">
          {/* About */}
          {project.about && (
            <p className="font-body whitespace-pre-wrap" style={{ fontSize: 15, color: "rgba(255,255,255,0.82)", lineHeight: 1.9, maxWidth: 680 }}>
              {project.about}
            </p>
          )}

          {/* Editorial stat strip */}
          {results.length > 0 && (
            <div className="flex lg:flex-col gap-x-8 gap-y-6 lg:min-w-45">
              {results.map((r, i) => (
                <div key={i}>
                  <p className="font-heading font-black" style={{ fontSize: "2.1rem", color: accent, lineHeight: 1 }}>{r.value}</p>
                  <p className="font-body mt-1.5" style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", letterSpacing: "0.02em" }}>{r.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-10 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.09)" }}>
            {project.tech_stack.map((tag) => (
              <span key={tag} className="inline-block rounded-full px-3 py-1 font-body text-[11px] font-semibold"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)" }}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>,
    document.body
  );
}

/* ── Project Card — shared by homepage teaser + /work page ─── */
export function ProjectCard({
  project, index, onClick, hideFeaturedBadge = false,
}: {
  project: ProjectItem; index: number; onClick: () => void; hideFeaturedBadge?: boolean;
}) {
  const accent = primaryAccent(project.categories);

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: EASE }}
      layout
      whileHover={{ boxShadow: "0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px rgba(249,115,22,0.35), 0 0 40px rgba(249,115,22,0.12)" }}
      className="group relative cursor-pointer rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: "linear-gradient(150deg, rgba(255,255,255,0.075) 0%, rgba(255,255,255,0.025) 100%)",
        border: "1px solid rgba(249,115,22,0.14)",
        backdropFilter: "blur(20px) saturate(1.5)",
        WebkitBackdropFilter: "blur(20px) saturate(1.5)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
        transition: "box-shadow 0.35s ease",
      }}
      onClick={onClick}
    >
      {/* Image — clean, no text overlaid on it */}
      <div className="relative overflow-hidden m-2 rounded-xl" style={{ aspectRatio: "16/11" }}>
        {project.featured_image ? (
          <img
            src={project.featured_image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${accent}14, #1a1a1a)` }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1" opacity={0.25}>
              <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        )}

        {/* Hover scrim, just enough for the reveal button to read */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ background: "rgba(0,0,0,0.32)" }} />

        {/* Featured badge — top left, only badge that lives on the image */}
        {!hideFeaturedBadge && project.is_featured && (
          <div className="absolute top-2.5 left-2.5">
            <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.75 text-[9px] font-bold backdrop-blur-sm"
              style={{ background: "rgba(249,115,22,0.28)", color: "#fff", border: "1px solid rgba(249,115,22,0.55)" }}>
              <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
              Featured
            </span>
          </div>
        )}

        {/* View case study — reveals on hover */}
        <div className="absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
          style={{ background: "#f97316" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
          </svg>
        </div>
      </div>

      {/* Content — index, categories, title, tagline */}
      <div className="px-4 pt-3.5 pb-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap gap-1.5">
            {project.categories.map((cat) => {
              const a = CATEGORY_ACCENT[cat] ?? "#f97316";
              return (
                <span key={cat}
                  className="inline-block rounded-full px-2.5 py-0.75 text-[9px] font-bold uppercase tracking-widest"
                  style={{ background: `${a}1f`, color: a, border: `1px solid ${a}44` }}>
                  {cat}
                </span>
              );
            })}
          </div>
          <span className="font-heading font-black shrink-0 select-none" style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.16)" }}>
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="font-heading font-black text-white leading-tight mb-1.5"
          style={{ fontSize: "1.05rem", letterSpacing: "-0.01em" }}>
          {project.title}
        </h3>

        {project.tagline && (
          <p className="font-body line-clamp-2" style={{ fontSize: 12.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>
            {project.tagline}
          </p>
        )}
      </div>
    </motion.div>
  );
}
