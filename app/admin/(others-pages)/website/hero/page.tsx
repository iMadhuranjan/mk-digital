"use client";
import React, { useCallback, useEffect, useState } from "react";

interface HeroStat { value: number; suffix: string; label: string; }
interface HeroData {
  badge:                string;
  headline_line1:       string;
  headline_line2:       string;
  headline_orange_word: string;
  subtext:              string;
  primary_btn_label:    string;
  primary_btn_href:     string;
  whatsapp_link:        string;
  stats:                HeroStat[];
}

const DEFAULTS: HeroData = {
  badge: "DIGITAL MARKETING AGENCY ✦",
  headline_line1: "We Build. We Rank.",
  headline_line2: "We Grow.",
  headline_orange_word: "Rank.",
  subtext: "",
  primary_btn_label: "See Our Work",
  primary_btn_href: "#projects",
  whatsapp_link: "",
  stats: [
    { value: 10, suffix: "+", label: "Happy Clients" },
    { value: 23, suffix: "+", label: "Projects Done" },
    { value: 2,  suffix: "+", label: "Yrs Experience" },
  ],
};

const inputClass = "h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 pb-2 border-b border-gray-100">{title}</p>
      {children}
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs text-gray-500 font-medium">{label}</label>
      {children}
      {hint && <p className="text-xs text-gray-300">{hint}</p>}
    </div>
  );
}

export default function HeroAdminPage() {
  const [form, setForm]       = useState<HeroData>(DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);
  const [saved, setSaved]     = useState(false);
  const [error, setError]     = useState("");

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/admin/hero")
      .then((r) => r.json())
      .then((d) => {
        const h = d.hero ?? DEFAULTS;
        setForm({ ...DEFAULTS, ...h, stats: h.stats?.length ? h.stats : DEFAULTS.stats });
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const set = <K extends keyof HeroData>(key: K, val: HeroData[K]) =>
    setForm((p) => ({ ...p, [key]: val }));

  const setStat    = (i: number, field: keyof HeroStat, val: string | number) =>
    setForm((p) => { const s = [...p.stats]; s[i] = { ...s[i], [field]: val }; return { ...p, stats: s }; });
  const addStat    = () => setForm((p) => ({ ...p, stats: [...p.stats, { value: 0, suffix: "+", label: "" }] }));
  const removeStat = (i: number) => setForm((p) => ({ ...p, stats: p.stats.filter((_, idx) => idx !== i) }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setError(""); setSaved(false);
    try {
      const res = await fetch("/api/admin/hero", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) { const d = await res.json(); throw new Error(d.error ?? "Failed"); }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong.");
    } finally { setSaving(false); }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="h-8 w-8 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
    </div>
  );

  /* Inline preview */
  const line1Words = form.headline_line1.split(" ");
  const line2Words = form.headline_line2.split(" ");

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Hero Section</h1>
        <p className="text-sm text-gray-400 mt-0.5">Edit the main homepage hero content.</p>
      </div>

      {/* Preview */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#0a0a0a" }}>
        <div className="px-8 py-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-5 rounded-full px-3.5 py-1"
            style={{ background: "rgba(249,115,22,0.06)", border: "1px solid rgba(249,115,22,0.18)", fontSize: 9, letterSpacing: "0.14em", color: "#f97316" }}>
            {form.badge}
          </div>
          {/* Headline */}
          <h2 className="font-heading font-black leading-[1.04] mb-4" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            <span className="block">
              {line1Words.map((w, i) => (
                <span key={i} className={`mr-[0.16em] ${w === form.headline_orange_word ? "text-[#f97316]" : "text-white"}`}>{w}</span>
              ))}
            </span>
            <span className="block text-white">{form.headline_line2}</span>
          </h2>
          {/* Subtext */}
          <p className="text-sm mb-6 max-w-xl" style={{ color: "#c0c0c2", lineHeight: 1.72 }}>{form.subtext}</p>
          {/* Buttons */}
          <div className="flex items-center gap-3 flex-wrap mb-6">
            <span className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white"
              style={{ background: "#131313", border: "1px solid rgba(255,255,255,0.2)" }}>
              {form.primary_btn_label}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
              style={{ background: "#131313", border: "1px solid rgba(255,255,255,0.2)" }}>
              <span style={{ color: "#25D366" }}>●</span> WhatsApp Us
            </span>
          </div>
          {/* Stats */}
          <div className="flex items-start gap-8">
            {form.stats.map((s, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-heading font-black text-white text-2xl leading-none">{s.value}{s.suffix}</span>
                <span className="text-[#555] text-[10px] mt-1 uppercase tracking-wide">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-theme-xs space-y-7">

        <Section title="Badge">
          <Field label="Badge text">
            <input type="text" value={form.badge} onChange={(e) => set("badge", e.target.value)}
              placeholder="DIGITAL MARKETING AGENCY ✦" className={inputClass} />
          </Field>
        </Section>

        <Section title="Headline">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Desktop line 1" hint='Words on the first line, e.g. "We Build. We Rank."'>
              <input type="text" value={form.headline_line1} onChange={(e) => set("headline_line1", e.target.value)}
                placeholder="We Build. We Rank." className={inputClass} />
            </Field>
            <Field label="Desktop line 2" hint='Words on the second line, e.g. "We Grow."'>
              <input type="text" value={form.headline_line2} onChange={(e) => set("headline_line2", e.target.value)}
                placeholder="We Grow." className={inputClass} />
            </Field>
          </div>
          <Field label="Orange word" hint="Must match a word exactly as typed above (including punctuation)">
            <input type="text" value={form.headline_orange_word} onChange={(e) => set("headline_orange_word", e.target.value)}
              placeholder="Rank." className={inputClass} />
          </Field>
        </Section>

        <Section title="Subtext">
          <textarea value={form.subtext} onChange={(e) => set("subtext", e.target.value)} rows={4}
            placeholder="Your website should be your best salesperson…"
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 resize-none" />
        </Section>

        <Section title="Buttons">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Primary button label">
              <input type="text" value={form.primary_btn_label} onChange={(e) => set("primary_btn_label", e.target.value)}
                placeholder="See Our Work" className={inputClass} />
            </Field>
            <Field label="Primary button link" hint='Use "#section-id" to scroll, or a full URL'>
              <input type="text" value={form.primary_btn_href} onChange={(e) => set("primary_btn_href", e.target.value)}
                placeholder="#projects" className={inputClass} />
            </Field>
          </div>
          <Field label="WhatsApp link" hint="Full URL e.g. https://wa.me/44XXXXXXXXXX">
            <input type="text" value={form.whatsapp_link} onChange={(e) => set("whatsapp_link", e.target.value)}
              placeholder="https://wa.me/44XXXXXXXXXX" className={inputClass} />
          </Field>
        </Section>

        <Section title="Mobile Stats">
          <div className="space-y-3">
            {form.stats.map((s, i) => (
              <div key={i} className="grid grid-cols-[1fr_80px_1fr_auto] gap-3 items-end">
                <Field label={i === 0 ? "Number" : ""}>
                  <input type="number" value={s.value} min={0}
                    onChange={(e) => setStat(i, "value", Number(e.target.value))} className={inputClass} />
                </Field>
                <Field label={i === 0 ? "Suffix" : ""}>
                  <input type="text" value={s.suffix}
                    onChange={(e) => setStat(i, "suffix", e.target.value)}
                    placeholder="+" className={inputClass} />
                </Field>
                <Field label={i === 0 ? "Label" : ""}>
                  <input type="text" value={s.label}
                    onChange={(e) => setStat(i, "label", e.target.value)}
                    placeholder="Happy Clients" className={inputClass} />
                </Field>
                <button type="button" onClick={() => removeStat(i)}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border border-red-100 text-red-400 hover:bg-red-50 transition-colors ${i === 0 ? "mt-6" : ""}`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            ))}
            {form.stats.length < 4 && (
              <button type="button" onClick={addStat}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:text-brand-600 transition-colors">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Add Stat
              </button>
            )}
          </div>
        </Section>

        {error && <p className="text-sm font-medium text-red-500">{error}</p>}

        <div className="flex items-center gap-3 pt-1">
          <button type="submit" disabled={saving}
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors">
            {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
            {saving ? "Saving…" : "Save Changes"}
          </button>
          {saved && (
            <span className="flex items-center gap-1.5 text-sm font-medium text-green-600">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Saved!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
