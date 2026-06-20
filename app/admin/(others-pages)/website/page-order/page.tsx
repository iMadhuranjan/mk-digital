"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";

const DEFAULT_ORDER = [
  "hero", "clients", "about", "services", "process",
  "world_evolving", "techstack", "testimonials", "faq", "contact",
];

const SECTION_META: Record<string, { label: string; desc: string; icon: React.ReactNode }> = {
  hero:          { label: "Hero",           desc: "Main banner with headline, subtext & buttons",  icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg> },
  clients:       { label: "Client Logos",   desc: "Scrolling ticker strip of client logos",        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg> },
  about:         { label: "About",          desc: "Who We Are section with Earth animation",       icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> },
  services:      { label: "Services",       desc: "3-column service cards grid",                  icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg> },
  process:       { label: "Process",        desc: "How We Work — scroll-stack step cards",        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
  world_evolving:{ label: "World Evolving", desc: "AI world evolving feature highlight",          icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> },
  techstack:     { label: "Tech Stack",     desc: "Marquee strip of technologies",                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> },
  testimonials:  { label: "Testimonials",   desc: "Client quote slider with photos",              icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
  faq:           { label: "FAQ",            desc: "Accordion two-column FAQ section",             icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> },
  contact:       { label: "Contact",        desc: "Contact form & info section",                  icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> },
};

export default function PageOrderPage() {
  const [sections, setSections] = useState<string[]>(DEFAULT_ORDER);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [saved, setSaved]       = useState(false);
  const [error, setError]       = useState("");

  // drag state
  const dragIndex  = useRef<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/admin/page-order")
      .then((r) => r.json())
      .then((d) => setSections(d.sections ?? DEFAULT_ORDER))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  /* ── Drag handlers ── */
  const onDragStart = (i: number) => { dragIndex.current = i; };
  const onDragOver  = (e: React.DragEvent, i: number) => { e.preventDefault(); setOverIndex(i); };
  const onDrop      = (e: React.DragEvent, i: number) => {
    e.preventDefault();
    if (dragIndex.current === null || dragIndex.current === i) { setOverIndex(null); return; }
    const next = [...sections];
    const [moved] = next.splice(dragIndex.current, 1);
    next.splice(i, 0, moved);
    setSections(next);
    dragIndex.current = null;
    setOverIndex(null);
  };
  const onDragEnd = () => { dragIndex.current = null; setOverIndex(null); };

  /* ── Up / Down ── */
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= sections.length) return;
    const next = [...sections];
    [next[i], next[j]] = [next[j], next[i]];
    setSections(next);
  };

  /* ── Save ── */
  const handleSave = async () => {
    setSaving(true); setError(""); setSaved(false);
    try {
      const res = await fetch("/api/admin/page-order", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sections }),
      });
      if (!res.ok) throw new Error("Failed to save");
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong.");
    } finally { setSaving(false); }
  };

  /* ── Reset ── */
  const handleReset = () => { setSections([...DEFAULT_ORDER]); setSaved(false); };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="h-8 w-8 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Page Order</h1>
          <p className="text-sm text-gray-400 mt-0.5">Drag sections up and down to reorder them on the homepage.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              <path d="M3 3v5h5"/>
            </svg>
            Reset
          </button>
          <button onClick={handleSave} disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors">
            {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
            {saving ? "Saving…" : "Save Order"}
          </button>
        </div>
      </div>

      {saved  && <p className="flex items-center gap-1.5 text-sm font-medium text-green-600"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>Order saved — homepage will update immediately.</p>}
      {error  && <p className="text-sm font-medium text-red-500">{error}</p>}

      {/* Legend */}
      <div className="flex items-center gap-6 text-xs text-gray-400">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-gray-100 border border-gray-200" />
          Drag handle
        </span>
        <span className="flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15"/></svg>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
          Move up / down
        </span>
      </div>

      {/* List */}
      <div className="space-y-2">
        {sections.map((key, i) => {
          const meta = SECTION_META[key] ?? { label: key, desc: "", icon: null };
          const isOver = overIndex === i;
          return (
            <div
              key={key}
              draggable
              onDragStart={() => onDragStart(i)}
              onDragOver={(e) => onDragOver(e, i)}
              onDrop={(e) => onDrop(e, i)}
              onDragEnd={onDragEnd}
              className={`flex items-center gap-4 rounded-2xl border bg-white px-4 py-3.5 cursor-grab active:cursor-grabbing transition-all select-none ${
                isOver
                  ? "border-brand-400 shadow-md shadow-brand-500/10 scale-[1.01]"
                  : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
              }`}
            >
              {/* Drag handle */}
              <div className="shrink-0 text-gray-300 hover:text-gray-400 transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/>
                  <circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/>
                  <circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/>
                </svg>
              </div>

              {/* Position badge */}
              <span className="shrink-0 flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-xs font-bold text-gray-500">
                {i + 1}
              </span>

              {/* Icon */}
              <span className="shrink-0 flex h-9 w-9 items-center justify-center rounded-xl border border-gray-100 text-gray-400">
                {meta.icon}
              </span>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800">{meta.label}</p>
                <p className="text-xs text-gray-400 truncate">{meta.desc}</p>
              </div>

              {/* Up / Down */}
              <div className="shrink-0 flex flex-col gap-0.5">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0}
                  className="flex h-6 w-7 items-center justify-center rounded text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-20 disabled:cursor-not-allowed transition-colors">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="18 15 12 9 6 15"/></svg>
                </button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === sections.length - 1}
                  className="flex h-6 w-7 items-center justify-center rounded text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-20 disabled:cursor-not-allowed transition-colors">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fixed / non-movable note */}
      <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-3 flex items-center gap-3">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-gray-400">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <p className="text-xs text-gray-400">Navbar and Footer always stay fixed at the top and bottom.</p>
      </div>
    </div>
  );
}
