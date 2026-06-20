"use client";
import { uploadImage } from "@/src/admin/lib/apiHelper";
import React, { useRef, useState } from "react";

export interface TestimonialFormData {
  quote: string;
  name: string;
  role: string;
  photo: string;
  accent: string;
  sort_order: number;
  is_active: boolean;
}

interface Props {
  initial?: Partial<TestimonialFormData>;
  onSubmit: (data: TestimonialFormData) => Promise<void>;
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

export default function TestimonialForm({ initial, onSubmit, submitLabel = "Save" }: Props) {
  const [form, setForm] = useState<TestimonialFormData>({
    quote:      initial?.quote      ?? "",
    name:       initial?.name       ?? "",
    role:       initial?.role       ?? "",
    photo:      initial?.photo      ?? "",
    accent:     initial?.accent     ?? "#f97316",
    sort_order: initial?.sort_order ?? 0,
    is_active:  initial?.is_active  ?? true,
  });
  const [saving, setSaving]   = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError]     = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const set = (key: keyof TestimonialFormData, value: string | boolean) =>
    setForm((p) => ({ ...p, [key]: value }));

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const path = await uploadImage(file);
      set("photo", path);
    } catch {
      setError("Image upload failed. Try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.quote.trim() || !form.name.trim() || !form.role.trim()) {
      setError("Quote, name and role are required.");
      return;
    }
    setSaving(true); setError("");
    try {
      await onSubmit(form);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="Quote *">
        <textarea
          value={form.quote}
          onChange={(e) => set("quote", e.target.value)}
          rows={4}
          placeholder="Write the testimonial quote..."
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 resize-none"
        />
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Client Name *">
          <input type="text" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Raj Sharma" className={inputClass} />
        </Field>
        <Field label="Role / Company *">
          <input type="text" value={form.role} onChange={(e) => set("role", e.target.value)} placeholder="CEO, FashionHub India" className={inputClass} />
        </Field>
      </div>

      {/* Photo upload */}
      <Field label="Photo" hint="Upload a photo or paste a URL below.">
        <div className="flex items-center gap-4">
          {/* Preview */}
          <div className="shrink-0">
            {form.photo ? (
              <img src={form.photo} alt="preview" className="h-14 w-14 rounded-full object-cover ring-2 ring-gray-200" />
            ) : (
              <div className="h-14 w-14 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
            )}
          </div>
          <div className="flex-1 space-y-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors"
            >
              {uploading ? (
                <><span className="h-3.5 w-3.5 rounded-full border-2 border-gray-400 border-t-brand-500 animate-spin" /> Uploading…</>
              ) : (
                <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg> Upload Photo</>
              )}
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            <input
              type="text"
              value={form.photo}
              onChange={(e) => set("photo", e.target.value)}
              placeholder="Or paste image URL…"
              className={inputClass}
            />
          </div>
        </div>
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <Field label="Accent Color">
          <div className="flex items-center gap-3">
            <input type="color" value={form.accent} onChange={(e) => set("accent", e.target.value)} className="h-11 w-14 cursor-pointer rounded-lg border border-gray-200 p-1" />
            <input type="text" value={form.accent} onChange={(e) => set("accent", e.target.value)} className={inputClass} />
          </div>
        </Field>

        <Field label="Sort Order" hint="Lower = shown first (1, 2, 3…)">
          <input
            type="number"
            value={form.sort_order}
            onChange={(e) => setForm((p) => ({ ...p, sort_order: Number(e.target.value) }))}
            min={0}
            className={inputClass}
          />
        </Field>

        <Field label="Status">
          <button
            type="button"
            onClick={() => set("is_active", !form.is_active)}
            className={`relative inline-flex h-11 w-full items-center gap-3 rounded-xl border px-4 text-sm font-medium transition-colors ${
              form.is_active ? "border-green-200 bg-green-50 text-green-700" : "border-gray-200 bg-gray-50 text-gray-500"
            }`}
          >
            <span className={`h-4 w-8 rounded-full transition-colors ${form.is_active ? "bg-green-500" : "bg-gray-300"}`}>
              <span className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${form.is_active ? "translate-x-4" : "translate-x-0"}`} />
            </span>
            {form.is_active ? "Active (visible on website)" : "Inactive (hidden from website)"}
          </button>
        </Field>
      </div>

      {error && <p className="text-sm font-medium text-red-500">{error}</p>}

      <div className="pt-1">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors"
        >
          {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
          {saving ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
