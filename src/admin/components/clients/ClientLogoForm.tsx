"use client";
import { uploadImage } from "@/src/admin/lib/apiHelper";
import React, { useRef, useState } from "react";

export interface ClientLogoFormData {
  name:        string;
  logo:        string;
  logo_height: number;
  sort_order:  number;
  is_active:   boolean;
}

interface Props {
  initial?:     Partial<ClientLogoFormData>;
  onSubmit:     (data: ClientLogoFormData) => Promise<void>;
  submitLabel?: string;
}

const inputClass = "h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10";

export default function ClientLogoForm({ initial, onSubmit, submitLabel = "Save" }: Props) {
  const [form, setForm] = useState<ClientLogoFormData>({
    name:        initial?.name        ?? "",
    logo:        initial?.logo        ?? "",
    logo_height: initial?.logo_height ?? 70,
    sort_order:  initial?.sort_order  ?? 0,
    is_active:   initial?.is_active   ?? true,
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving]       = useState(false);
  const [error, setError]         = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof ClientLogoFormData>(key: K, val: ClientLogoFormData[K]) =>
    setForm((p) => ({ ...p, [key]: val }));

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const path = await uploadImage(file);
      set("logo", path);
    } catch { setError("Upload failed."); }
    finally { setUploading(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) { setError("Name is required."); return; }
    setSaving(true); setError("");
    try { await onSubmit(form); }
    catch (err: any) { setError(err?.message ?? "Something went wrong."); }
    finally { setSaving(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Client Name *</label>
        <input type="text" value={form.name} onChange={(e) => set("name", e.target.value)}
          placeholder="Acme Corp" className={inputClass} />
      </div>

      {/* Logo */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Logo</label>
        <div className="flex items-center gap-4">
          {/* Preview */}
          <div className="shrink-0 h-16 w-36 rounded-xl border border-gray-200 bg-gray-950 flex items-center justify-center p-3">
            {form.logo ? (
              <img src={form.logo} alt="logo preview"
                style={{ height: Math.min(form.logo_height, 48), width: "auto", maxWidth: "100%",
                  objectFit: "contain", filter: "grayscale(1) brightness(0) invert(1)", opacity: 0.7 }} />
            ) : (
              <span className="text-xs text-white/20">No logo</span>
            )}
          </div>
          <div className="flex-1 space-y-2">
            <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors">
              {uploading ? (
                <><span className="h-3.5 w-3.5 rounded-full border-2 border-gray-400 border-t-brand-500 animate-spin" />Uploading…</>
              ) : (
                <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                </svg>Upload Logo</>
              )}
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            <input type="text" value={form.logo} onChange={(e) => set("logo", e.target.value)}
              placeholder="/images/client/1.webp" className={inputClass} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Logo Height (px)</label>
          <input type="number" value={form.logo_height} min={20} max={200}
            onChange={(e) => set("logo_height", Number(e.target.value))} className={inputClass} />
          <p className="text-xs text-gray-400">Controls how tall the logo renders in the ticker</p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Sort Order</label>
          <input type="number" value={form.sort_order} min={0}
            onChange={(e) => set("sort_order", Number(e.target.value))} className={inputClass} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Status</label>
          <button type="button" onClick={() => set("is_active", !form.is_active)}
            className={`h-11 flex items-center gap-3 rounded-xl border px-4 text-sm font-medium transition-colors ${
              form.is_active ? "border-green-200 bg-green-50 text-green-700" : "border-gray-200 bg-gray-50 text-gray-500"
            }`}>
            <span className={`h-4 w-8 rounded-full transition-colors ${form.is_active ? "bg-green-500" : "bg-gray-300"}`}>
              <span className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${form.is_active ? "translate-x-4" : "translate-x-0"}`} />
            </span>
            {form.is_active ? "Active" : "Inactive"}
          </button>
        </div>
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
