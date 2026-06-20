"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";

const DEFAULT_ORDER = [
  "hero", "clients", "about", "services", "process",
  "world_evolving", "techstack", "testimonials", "faq", "contact",
];

const LABELS: Record<string, string> = {
  hero:          "Hero",
  clients:       "Client Logos",
  about:         "About",
  services:      "Services",
  process:       "Process",
  world_evolving:"World Evolving",
  techstack:     "Tech Stack",
  testimonials:  "Testimonials",
  faq:           "FAQ",
  contact:       "Contact",
};

export default function PageOrderPage() {
  const [sections, setSections] = useState<string[]>(DEFAULT_ORDER);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [saved, setSaved]       = useState(false);
  const [error, setError]       = useState("");

  const dragIndex = useRef<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/admin/page-order")
      .then((r) => r.json())
      .then((d) => setSections(d.sections ?? DEFAULT_ORDER))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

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

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= sections.length) return;
    const next = [...sections];
    [next[i], next[j]] = [next[j], next[i]];
    setSections(next);
  };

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

  const handleReset = () => { setSections([...DEFAULT_ORDER]); setSaved(false); };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="h-8 w-8 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Page Order</h1>
          <p className="text-sm text-gray-400 mt-0.5">Drag or use arrows to reorder homepage sections.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            Reset
          </button>
          <button onClick={handleSave} disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors">
            {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
            {saving ? "Saving…" : "Save Order"}
          </button>
        </div>
      </div>

      {saved && <p className="flex items-center gap-1.5 text-sm font-medium text-green-600"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>Saved — homepage updated.</p>}
      {error && <p className="text-sm font-medium text-red-500">{error}</p>}

      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden divide-y divide-gray-100">
        {sections.map((key, i) => (
          <div
            key={key}
            draggable
            onDragStart={() => onDragStart(i)}
            onDragOver={(e) => onDragOver(e, i)}
            onDrop={(e) => onDrop(e, i)}
            onDragEnd={onDragEnd}
            className={`flex items-center gap-3 px-4 py-3 cursor-grab active:cursor-grabbing select-none transition-colors ${
              overIndex === i ? "bg-brand-50" : "hover:bg-gray-50"
            }`}
          >
            {/* Grip */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 text-gray-300">
              <circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/>
              <circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/>
              <circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/>
            </svg>

            {/* Position */}
            <span className="shrink-0 w-6 text-center text-xs font-bold text-gray-400">{i + 1}</span>

            {/* Name */}
            <span className="flex-1 text-sm font-semibold text-gray-800">{LABELS[key] ?? key}</span>

            {/* Up / Down */}
            <div className="flex gap-0.5 shrink-0">
              <button onClick={() => move(i, -1)} disabled={i === 0}
                className="flex h-7 w-7 items-center justify-center rounded text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-20 disabled:cursor-not-allowed transition-colors">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="18 15 12 9 6 15"/></svg>
              </button>
              <button onClick={() => move(i, 1)} disabled={i === sections.length - 1}
                className="flex h-7 w-7 items-center justify-center rounded text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-20 disabled:cursor-not-allowed transition-colors">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-400">Navbar and Footer are fixed — they cannot be moved.</p>
    </div>
  );
}
