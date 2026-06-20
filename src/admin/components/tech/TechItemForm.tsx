"use client";
import React, { useState } from "react";

export interface TechItemFormData {
  name:       string;
  icon:       string;
  row:        1 | 2;
  sort_order: number;
  is_active:  boolean;
}

interface Props {
  initial?:     Partial<TechItemFormData>;
  onSubmit:     (data: TechItemFormData) => Promise<void>;
  submitLabel?: string;
}

const SI = (slug: string) => `https://cdn.simpleicons.org/${slug}/ffffff`;

const inputClass = "h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10";

export default function TechItemForm({ initial, onSubmit, submitLabel = "Save" }: Props) {
  const [form, setForm] = useState<TechItemFormData>({
    name:       initial?.name       ?? "",
    icon:       initial?.icon       ?? "",
    row:        initial?.row        ?? 1,
    sort_order: initial?.sort_order ?? 0,
    is_active:  initial?.is_active  ?? true,
  });
  const [iconMode, setIconMode] = useState<"slug" | "url">(
    initial?.icon?.startsWith("https://cdn.simpleicons.org") ? "slug" : "url"
  );
  const [slug, setSlug] = useState(() => {
    if (initial?.icon?.startsWith("https://cdn.simpleicons.org")) {
      const parts = initial.icon.split("/");
      return parts[parts.length - 2] ?? "";
    }
    return "";
  });
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState("");

  const set = <K extends keyof TechItemFormData>(key: K, val: TechItemFormData[K]) =>
    setForm((p) => ({ ...p, [key]: val }));

  const previewIcon = iconMode === "slug" ? SI(slug || "react") : form.icon;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) { setError("Name is required."); return; }
    const finalIcon = iconMode === "slug" ? SI(slug) : form.icon.trim();
    setSaving(true); setError("");
    try {
      await onSubmit({ ...form, icon: finalIcon });
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong.");
    } finally { setSaving(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Name */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Name *</label>
        <input type="text" value={form.name} onChange={(e) => set("name", e.target.value)}
          placeholder="React" className={inputClass} />
      </div>

      {/* Icon */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Icon</label>

        {/* Mode tabs */}
        <div className="flex gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1 w-fit">
          {(["slug", "url"] as const).map((m) => (
            <button key={m} type="button" onClick={() => setIconMode(m)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                iconMode === m ? "bg-white text-gray-800 shadow-sm" : "text-gray-400 hover:text-gray-600"
              }`}>
              {m === "slug" ? "SimpleIcons slug" : "Custom URL"}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Preview */}
          <div className="shrink-0 h-14 w-14 rounded-xl flex items-center justify-center"
            style={{ background: "#111" }}>
            {previewIcon ? (
              <img src={previewIcon} alt="preview" width={32} height={32}
                className="object-contain"
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = "0.2"; }} />
            ) : (
              <div className="h-8 w-8 rounded bg-gray-700" />
            )}
          </div>

          <div className="flex-1 space-y-1.5">
            {iconMode === "slug" ? (
              <>
                <input type="text" value={slug} onChange={(e) => setSlug(e.target.value.toLowerCase().trim())}
                  placeholder="react, nextdotjs, tailwindcss…" className={inputClass} />
                <p className="text-xs text-gray-400">
                  Find slugs at{" "}
                  <span className="font-mono text-gray-500">simpleicons.org</span>
                  {" "}— use the exact slug shown on the site
                </p>
              </>
            ) : (
              <input type="text" value={form.icon} onChange={(e) => set("icon", e.target.value)}
                placeholder="https://cdn.simpleicons.org/react/ffffff" className={inputClass} />
            )}
          </div>
        </div>
      </div>

      {/* Row + Sort Order + Status */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Row</label>
          <div className="flex gap-2">
            {([1, 2] as const).map((r) => (
              <button key={r} type="button" onClick={() => set("row", r)}
                className={`flex-1 h-11 rounded-xl border text-sm font-semibold transition-colors ${
                  form.row === r
                    ? "border-brand-400 bg-brand-50 text-brand-600"
                    : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                }`}>
                Row {r}
              </button>
            ))}
          </div>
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
