"use client";
import { uploadImage } from "@/src/admin/lib/apiHelper";
import React, { useRef, useState } from "react";

export interface ServiceFormData {
  title: string;
  desc: string;
  features: string[];
  icon: string;
  link: string;
  sort_order: number;
  is_active: boolean;
  show_in_footer: boolean;
}

interface Props {
  initial?: Partial<ServiceFormData>;
  onSubmit: (data: ServiceFormData) => Promise<void>;
  submitLabel?: string;
}

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">{label}</label>
      {children}
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
    </div>
  );
}

const inputClass = "h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10";

function IconPreview({ icon }: { icon: string }) {
  if (!icon) return (
    <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-300">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
      </svg>
    </div>
  );
  if (icon.trimStart().startsWith("<")) {
    return (
      <div className="h-10 w-10 text-brand-500"
        dangerouslySetInnerHTML={{ __html: icon }} />
    );
  }
  return <img src={icon} alt="icon" className="h-10 w-10 object-contain rounded" />;
}

export default function ServiceForm({ initial, onSubmit, submitLabel = "Save" }: Props) {
  const [form, setForm] = useState<ServiceFormData>({
    title:      initial?.title      ?? "",
    desc:       initial?.desc       ?? "",
    features:   initial?.features   ?? [""],
    icon:       initial?.icon       ?? "",
    link:       initial?.link       ?? "",
    sort_order: initial?.sort_order ?? 0,
    is_active:  initial?.is_active  ?? true,
    show_in_footer: initial?.show_in_footer ?? false,
  });
  const [iconTab, setIconTab]     = useState<"url" | "svg">(
    initial?.icon?.trimStart().startsWith("<") ? "svg" : "url"
  );
  const [saving, setSaving]       = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError]         = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof ServiceFormData>(key: K, value: ServiceFormData[K]) =>
    setForm((p) => ({ ...p, [key]: value }));

  /* features */
  const setFeature = (i: number, val: string) =>
    setForm((p) => { const f = [...p.features]; f[i] = val; return { ...p, features: f }; });
  const addFeature    = () => setForm((p) => ({ ...p, features: [...p.features, ""] }));
  const removeFeature = (i: number) =>
    setForm((p) => ({ ...p, features: p.features.filter((_, idx) => idx !== i) }));

  /* svg upload */
  const handleSVGUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type === "image/svg+xml" || file.name.endsWith(".svg")) {
      const text = await file.text();
      set("icon", text);
      setIconTab("svg");
    } else {
      setUploading(true);
      try {
        const path = await uploadImage(file);
        set("icon", path);
        setIconTab("url");
      } catch {
        setError("Upload failed.");
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.desc.trim()) {
      setError("Title and description are required.");
      return;
    }
    setSaving(true); setError("");
    try {
      await onSubmit({ ...form, features: form.features.filter((f) => f.trim()) });
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Title *">
          <input type="text" value={form.title} onChange={(e) => set("title", e.target.value)}
            placeholder="Web Design & Development" className={inputClass} />
        </Field>
        <Field label="Sort Order" hint="Lower = shown first">
          <input type="number" value={form.sort_order} min={0}
            onChange={(e) => set("sort_order", Number(e.target.value))} className={inputClass} />
        </Field>
      </div>

      <Field label="Page Link" hint="e.g. /services/web-design — opens on Learn More click (same page, no reload)">
        <input type="text" value={form.link} onChange={(e) => set("link", e.target.value)}
          placeholder="/services/web-design" className={inputClass} />
      </Field>

      <Field label="Description *">
        <textarea value={form.desc} onChange={(e) => set("desc", e.target.value)} rows={3}
          placeholder="Short description of the service..."
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 resize-none" />
      </Field>

      {/* Features */}
      <Field label="Features" hint="Bullet points shown on the card">
        <div className="space-y-2">
          {form.features.map((f, i) => (
            <div key={i} className="flex items-center gap-2">
              <input type="text" value={f} onChange={(e) => setFeature(i, e.target.value)}
                placeholder={`Feature ${i + 1}`} className={inputClass} />
              {form.features.length > 1 && (
                <button type="button" onClick={() => removeFeature(i)}
                  className="shrink-0 flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 text-red-400 hover:bg-red-50 transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={addFeature}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:text-brand-600 transition-colors">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Feature
          </button>
        </div>
      </Field>

      {/* Icon */}
      <Field label="Icon" hint="Upload SVG/image, paste SVG code, or enter a URL">
        <div className="space-y-3">
          {/* Tabs */}
          <div className="flex gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1 w-fit">
            {(["url", "svg"] as const).map((tab) => (
              <button key={tab} type="button" onClick={() => setIconTab(tab)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  iconTab === tab ? "bg-white text-gray-800 shadow-sm" : "text-gray-400 hover:text-gray-600"
                }`}>
                {tab === "url" ? "Image / URL" : "SVG Code"}
              </button>
            ))}
          </div>

          <div className="flex items-start gap-4">
            {/* Preview */}
            <div className="shrink-0 h-14 w-14 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center p-2">
              <IconPreview icon={form.icon} />
            </div>

            <div className="flex-1 space-y-2">
              {/* Upload button */}
              <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors">
                {uploading ? (
                  <><span className="h-3.5 w-3.5 rounded-full border-2 border-gray-400 border-t-brand-500 animate-spin" />Uploading…</>
                ) : (
                  <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>Upload SVG / Image</>
                )}
              </button>
              <input ref={fileRef} type="file" accept="image/*,.svg" className="hidden" onChange={handleSVGUpload} />

              {iconTab === "url" ? (
                <input type="text" value={form.icon.trimStart().startsWith("<") ? "" : form.icon}
                  onChange={(e) => set("icon", e.target.value)}
                  placeholder="https://example.com/icon.svg"
                  className={inputClass} />
              ) : (
                <textarea value={form.icon} onChange={(e) => set("icon", e.target.value)} rows={5}
                  placeholder={'<svg viewBox="0 0 24 24" ...>...</svg>'}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs font-mono text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 resize-none" />
              )}
            </div>
          </div>
        </div>
      </Field>

      {/* Status + Footer */}
      <div className="flex flex-col sm:flex-row gap-5">
        <Field label="Status">
          <button type="button" onClick={() => set("is_active", !form.is_active)}
            className={`relative inline-flex h-11 w-fit items-center gap-3 rounded-xl border px-4 text-sm font-medium transition-colors ${
              form.is_active ? "border-green-200 bg-green-50 text-green-700" : "border-gray-200 bg-gray-50 text-gray-500"
            }`}>
            <span className={`h-4 w-8 rounded-full transition-colors ${form.is_active ? "bg-green-500" : "bg-gray-300"}`}>
              <span className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${form.is_active ? "translate-x-4" : "translate-x-0"}`} />
            </span>
            {form.is_active ? "Active (visible on website)" : "Inactive (hidden from website)"}
          </button>
        </Field>

        <Field label="Footer" hint="Show this service as a link in the site footer">
          <button type="button" onClick={() => set("show_in_footer", !form.show_in_footer)}
            className={`relative inline-flex h-11 w-fit items-center gap-3 rounded-xl border px-4 text-sm font-medium transition-colors ${
              form.show_in_footer ? "border-brand-200 bg-brand-50 text-brand-700" : "border-gray-200 bg-gray-50 text-gray-500"
            }`}>
            <span className={`h-4 w-8 rounded-full transition-colors ${form.show_in_footer ? "bg-brand-500" : "bg-gray-300"}`}>
              <span className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${form.show_in_footer ? "translate-x-4" : "translate-x-0"}`} />
            </span>
            {form.show_in_footer ? "Shown in footer" : "Not shown in footer"}
          </button>
        </Field>
      </div>

      {error && <p className="text-sm font-medium text-red-500">{error}</p>}

      <div className="pt-1">
        <button type="submit" disabled={saving}
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors">
          {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
          {saving ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
