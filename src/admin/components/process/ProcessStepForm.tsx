"use client";
import { uploadImage } from "@/src/admin/lib/apiHelper";
import Image from "next/image";
import React, { useRef, useState } from "react";

export interface ProcessStepFormData {
  title:      string;
  subtitle:   string;
  desc:       string;
  extra_desc: string;
  tags:       string[];
  img:        string;
  sort_order: number;
  is_active:  boolean;
}

interface Props {
  initial?:    Partial<ProcessStepFormData>;
  onSubmit:    (data: ProcessStepFormData) => Promise<void>;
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
const taClass    = "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 resize-none";

export default function ProcessStepForm({ initial, onSubmit, submitLabel = "Save" }: Props) {
  const [form, setForm] = useState<ProcessStepFormData>({
    title:      initial?.title      ?? "",
    subtitle:   initial?.subtitle   ?? "",
    desc:       initial?.desc       ?? "",
    extra_desc: initial?.extra_desc ?? "",
    tags:       initial?.tags       ?? [""],
    img:        initial?.img        ?? "",
    sort_order: initial?.sort_order ?? 0,
    is_active:  initial?.is_active  ?? true,
  });
  const [saving, setSaving]       = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError]         = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof ProcessStepFormData>(key: K, val: ProcessStepFormData[K]) =>
    setForm((p) => ({ ...p, [key]: val }));

  const setTag    = (i: number, v: string) =>
    setForm((p) => { const t = [...p.tags]; t[i] = v; return { ...p, tags: t }; });
  const addTag    = () => setForm((p) => ({ ...p, tags: [...p.tags, ""] }));
  const removeTag = (i: number) =>
    setForm((p) => ({ ...p, tags: p.tags.filter((_, idx) => idx !== i) }));

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const path = await uploadImage(file);
      set("img", path);
    } catch { setError("Upload failed."); }
    finally { setUploading(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) { setError("Title is required."); return; }
    setSaving(true); setError("");
    try {
      await onSubmit({ ...form, tags: form.tags.filter((t) => t.trim()) });
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong.");
    } finally { setSaving(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Title *">
          <input type="text" value={form.title} onChange={(e) => set("title", e.target.value)}
            placeholder="Discovery" className={inputClass} />
        </Field>
        <Field label="Subtitle">
          <input type="text" value={form.subtitle} onChange={(e) => set("subtitle", e.target.value)}
            placeholder="We listen before we build." className={inputClass} />
        </Field>
      </div>

      <Field label="Description">
        <textarea value={form.desc} onChange={(e) => set("desc", e.target.value)} rows={3}
          placeholder="Main paragraph shown on all screen sizes." className={taClass} />
      </Field>

      <Field label="Extra Detail" hint="Shown on desktop only as a secondary paragraph">
        <textarea value={form.extra_desc} onChange={(e) => set("extra_desc", e.target.value)} rows={2}
          placeholder="Additional detail for desktop visitors..." className={taClass} />
      </Field>

      {/* Tags */}
      <Field label="Tags" hint="Keyword chips shown at the bottom of the card">
        <div className="space-y-2">
          {form.tags.map((t, i) => (
            <div key={i} className="flex items-center gap-2">
              <input type="text" value={t} onChange={(e) => setTag(i, e.target.value)}
                placeholder={`Tag ${i + 1}`} className={inputClass} />
              {form.tags.length > 1 && (
                <button type="button" onClick={() => removeTag(i)}
                  className="shrink-0 flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 text-red-400 hover:bg-red-50 transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={addTag}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:text-brand-600 transition-colors">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Tag
          </button>
        </div>
      </Field>

      {/* Icon image */}
      <Field label="Step Icon" hint="Upload a .webp or .png icon (e.g. /images/icons/1.webp)">
        <div className="flex items-center gap-4">
          {form.img && (
            <div className="relative h-14 w-14 shrink-0 rounded-xl border border-gray-200 bg-gray-50 p-1.5">
              <Image src={form.img} alt="icon" fill className="object-contain p-1" />
            </div>
          )}
          <div className="flex-1 space-y-2">
            <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors">
              {uploading ? (
                <><span className="h-3.5 w-3.5 rounded-full border-2 border-gray-400 border-t-brand-500 animate-spin" />Uploading…</>
              ) : (
                <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                </svg>Upload Icon</>
              )}
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            <input type="text" value={form.img} onChange={(e) => set("img", e.target.value)}
              placeholder="/images/icons/1.webp" className={inputClass} />
          </div>
        </div>
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Sort Order" hint="Lower = shown first (step 1 = lowest number)">
          <input type="number" value={form.sort_order} min={0}
            onChange={(e) => set("sort_order", Number(e.target.value))} className={inputClass} />
        </Field>
        <Field label="Status">
          <button type="button" onClick={() => set("is_active", !form.is_active)}
            className={`relative inline-flex h-11 w-full items-center gap-3 rounded-xl border px-4 text-sm font-medium transition-colors ${
              form.is_active ? "border-green-200 bg-green-50 text-green-700" : "border-gray-200 bg-gray-50 text-gray-500"
            }`}>
            <span className={`h-4 w-8 rounded-full transition-colors ${form.is_active ? "bg-green-500" : "bg-gray-300"}`}>
              <span className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${form.is_active ? "translate-x-4" : "translate-x-0"}`} />
            </span>
            {form.is_active ? "Active" : "Inactive"}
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
