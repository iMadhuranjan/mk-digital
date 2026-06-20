"use client";
import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const CATEGORIES = ["Website", "SEO", "Ecommerce", "Branding", "App"];

interface Result { label: string; value: string; }

function toSlug(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}

export default function CreateProjectPage() {
  const router = useRouter();
  const [title,          setTitle]          = useState("");
  const [slug,           setSlug]           = useState("");
  const [categories,     setCategories]     = useState<string[]>(["Website"]);
  const [tagline,        setTagline]        = useState("");
  const [about,          setAbout]          = useState("");
  const [techInput,      setTechInput]      = useState("");
  const [techStack,      setTechStack]      = useState<string[]>([]);
  const [results,        setResults]        = useState<Result[]>([{ label: "", value: "" }]);
  const [liveUrl,        setLiveUrl]        = useState("");
  const [isPublished,    setIsPublished]    = useState(false);
  const [isFeatured,     setIsFeatured]     = useState(false);
  const [order,          setOrder]          = useState(0);
  const [images,         setImages]         = useState<string[]>([]);
  const [featuredImage,  setFeaturedImage]  = useState("");
  const [uploading,      setUploading]      = useState(false);
  const [saving,         setSaving]         = useState(false);
  const [error,          setError]          = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  function handleTitleChange(v: string) { setTitle(v); setSlug(toSlug(v)); }
  function toggleCat(cat: string) {
    setCategories((prev) => prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]);
  }

  function addTech() {
    const tag = techInput.trim();
    if (tag && !techStack.includes(tag)) setTechStack((t) => [...t, tag]);
    setTechInput("");
  }
  function removeTech(tag: string) { setTechStack((t) => t.filter((x) => x !== tag)); }

  function addResult() { setResults((r) => [...r, { label: "", value: "" }]); }
  function removeResult(i: number) { setResults((r) => r.filter((_, idx) => idx !== i)); }
  function updateResult(i: number, key: keyof Result, val: string) {
    setResults((r) => r.map((x, idx) => idx === i ? { ...x, [key]: val } : x));
  }

  async function uploadFiles(files: FileList) {
    setUploading(true);
    const uploaded: string[] = [];
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      if (res.ok) { const d = await res.json(); uploaded.push(d.path); }
    }
    setImages((prev) => {
      const next = [...prev, ...uploaded];
      if (!featuredImage && next.length > 0) setFeaturedImage(next[0]);
      return next;
    });
    setUploading(false);
  }

  function removeImage(url: string) {
    setImages((prev) => {
      const next = prev.filter((x) => x !== url);
      if (featuredImage === url) setFeaturedImage(next[0] ?? "");
      return next;
    });
  }

  async function handleSave() {
    setError("");
    if (!title.trim() || !slug.trim()) { setError("Title and slug are required."); return; }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title, slug, categories, tagline, about,
          images, featured_image: featuredImage,
          tech_stack: techStack,
          results: results.filter((r) => r.label || r.value),
          live_url: liveUrl, is_published: isPublished,
          is_featured: isFeatured, order,
        }),
      });
      if (!res.ok) { const d = await res.json().catch(() => ({})); setError(d.error ?? "Failed to save"); return; }
      router.push("/admin/projects");
    } finally { setSaving(false); }
  }

  return (
    <div className="space-y-6 w-full">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/admin/projects" className="text-gray-400 hover:text-gray-600 transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">New Project</h1>
          <p className="text-sm text-gray-400 mt-0.5">Add a portfolio case study</p>
        </div>
      </div>

      {error && <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">{error}</div>}

      {/* Basic Info */}
      <Card title="Basic Info">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Project Title *">
            <input value={title} onChange={(e) => handleTitleChange(e.target.value)} placeholder="Amazing E-commerce Store" className={input} />
          </Field>
          <Field label="Slug *">
            <input value={slug} onChange={(e) => setSlug(toSlug(e.target.value))} placeholder="amazing-ecommerce-store" className={`${input} font-mono text-sm`} />
          </Field>
          <Field label="Categories (select all that apply)">
            <div className="flex flex-wrap gap-2 pt-0.5">
              {CATEGORIES.map((cat) => (
                <button key={cat} type="button" onClick={() => toggleCat(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${categories.includes(cat) ? "bg-orange-500 border-orange-500 text-white" : "bg-gray-50 border-gray-200 text-gray-500 hover:border-orange-300"}`}>
                  {cat}
                </button>
              ))}
            </div>
          </Field>
          <Field label="Display Order">
            <input type="number" value={order} onChange={(e) => setOrder(Number(e.target.value))} className={input} />
          </Field>
        </div>
        <Field label="Tagline (shown on card)">
          <input value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder="We built a lightning-fast store that tripled conversions" className={input} />
        </Field>
        <Field label="Live URL">
          <input value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} placeholder="https://client.com" className={input} />
        </Field>
        <div className="flex gap-6">
          <Toggle label="Published (visible on site)" checked={isPublished} onChange={setIsPublished} />
          <Toggle label="Featured (highlight in grid)" checked={isFeatured} onChange={setIsFeatured} />
        </div>
      </Card>

      {/* Images */}
      <Card title="Images">
        <p className="text-xs text-gray-400 mb-3">Upload multiple screenshots/mockups. Click a star to set as the featured card image.</p>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-4">
          {images.map((url) => (
            <div key={url} className="relative group rounded-xl overflow-hidden border-2 border-transparent hover:border-orange-300 transition-all aspect-video bg-gray-100">
              <img src={url} alt="" className="w-full h-full object-cover" />
              {/* Featured star */}
              <button onClick={() => setFeaturedImage(url)}
                className={`absolute top-1 left-1 w-6 h-6 rounded-full flex items-center justify-center transition-all ${featuredImage === url ? "bg-orange-500 text-white" : "bg-black/40 text-white/70 opacity-0 group-hover:opacity-100"}`}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill={featuredImage === url ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </button>
              {/* Remove */}
              <button onClick={() => removeImage(url)}
                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
              {featuredImage === url && (
                <div className="absolute bottom-0 left-0 right-0 bg-orange-500/90 text-white text-[9px] font-bold text-center py-0.5">FEATURED</div>
              )}
            </div>
          ))}
          <button onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="aspect-video rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-1.5 text-gray-400 hover:border-orange-300 hover:text-orange-400 transition-all cursor-pointer disabled:opacity-50">
            {uploading ? (
              <div className="h-5 w-5 rounded-full border-2 border-orange-400 border-t-transparent animate-spin" />
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                <span className="text-[10px] font-semibold">Add Image</span>
              </>
            )}
          </button>
        </div>
        <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && uploadFiles(e.target.files)} />
      </Card>

      {/* About */}
      <Card title="Case Study — About">
        <textarea value={about} onChange={(e) => setAbout(e.target.value)} rows={6}
          placeholder="Describe the project in detail — the challenge, what you built, the approach, results..."
          className={`${input} resize-none leading-relaxed`} />
      </Card>

      {/* Tech Stack */}
      <Card title="Tech Stack / Keywords">
        <p className="text-xs text-gray-400 mb-3">Add keywords shown on the card and case study (e.g. Analytics, AEO, Core Web Vitals, Shopify)</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {techStack.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3 py-1 text-xs font-semibold text-orange-600">
              {tag}
              <button onClick={() => removeTech(tag)} className="cursor-pointer hover:text-orange-800">×</button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input value={techInput} onChange={(e) => setTechInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTech(); }}}
            placeholder="Type a keyword and press Enter" className={`${input} flex-1`} />
          <button onClick={addTech} className="px-4 py-2 rounded-lg bg-orange-50 border border-orange-200 text-sm font-semibold text-orange-600 hover:bg-orange-100 transition-colors">Add</button>
        </div>
      </Card>

      {/* Results */}
      <Card title="Results / Metrics">
        <p className="text-xs text-gray-400 mb-4">Key numbers shown prominently in the case study modal.</p>
        {/* Column headers */}
        <div className="grid grid-cols-[1fr_1.8fr_auto] gap-3 mb-1 px-1">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Metric Value</span>
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Label / Description</span>
          <span className="w-8" />
        </div>
        <div className="space-y-2.5">
          {results.map((r, i) => (
            <div key={i} className="grid grid-cols-[1fr_1.8fr_auto] gap-3 items-center">
              <input value={r.value} onChange={(e) => updateResult(i, "value", e.target.value)}
                placeholder="e.g. 340%" className={input} />
              <input value={r.label} onChange={(e) => updateResult(i, "label", e.target.value)}
                placeholder="e.g. Organic Traffic Growth" className={input} />
              <button onClick={() => removeResult(i)}
                className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-colors shrink-0"
                style={{ background: results.length > 1 ? "#fff0ee" : "#f9fafb", border: "1px solid", borderColor: results.length > 1 ? "#fca5a5" : "#e5e7eb" }}
                disabled={results.length <= 1} title="Remove">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={results.length > 1 ? "#ef4444" : "#d1d5db"} strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          ))}
          <button onClick={addResult} className="text-sm text-orange-500 hover:text-orange-600 font-semibold transition-colors mt-1">+ Add metric</button>
        </div>
      </Card>

      {/* Save */}
      <div className="flex items-center gap-3 pb-8">
        <button onClick={handleSave} disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-bold hover:bg-orange-600 transition-colors disabled:opacity-60 cursor-pointer">
          {saving ? "Saving…" : "Save Project"}
        </button>
        <Link href="/admin/projects" className="px-6 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
          Cancel
        </Link>
      </div>
    </div>
  );
}

/* ── Shared sub-components ── */
const input = "w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-800 outline-none focus:border-orange-400 focus:bg-white transition-colors";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-5 py-3.5 border-b border-gray-100 bg-gray-50/60">
        <h2 className="text-sm font-bold text-gray-700">{title}</h2>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</label>
      {children}
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer select-none">
      <div onClick={() => onChange(!checked)}
        className={`w-9 h-5 rounded-full transition-colors relative ${checked ? "bg-orange-500" : "bg-gray-200"}`}>
        <div className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${checked ? "left-4" : "left-0.5"}`} />
      </div>
      <span className="text-sm text-gray-600">{label}</span>
    </label>
  );
}
