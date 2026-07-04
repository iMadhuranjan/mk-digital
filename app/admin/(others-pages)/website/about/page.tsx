"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { uploadImage } from "@/src/admin/lib/apiHelper";

interface AboutData {
  heading_white:  string;
  heading_orange: string;
  paragraphs:     string[];
  image:          string;
  cta_text:       string;
  cta_link:       string;
}

const DEFAULT: AboutData = {
  heading_white:  "Who We ",
  heading_orange: "Are.",
  paragraphs:     [""],
  image:          "",
  cta_text:       "",
  cta_link:       "",
};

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

export default function AboutAdminPage() {
  const [form, setForm]     = useState<AboutData>(DEFAULT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved]   = useState(false);
  const [error, setError]   = useState("");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/admin/about")
      .then((r) => r.json())
      .then((d) => {
        const about = d.about ?? DEFAULT;
        setForm({
          heading_white:  about.heading_white  ?? "Who We ",
          heading_orange: about.heading_orange ?? "Are.",
          paragraphs:     about.paragraphs?.length ? about.paragraphs : [""],
          image:          about.image ?? "",
          cta_text:       about.cta_text ?? "",
          cta_link:       about.cta_link ?? "",
        });
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const set = <K extends keyof AboutData>(key: K, val: AboutData[K]) =>
    setForm((p) => ({ ...p, [key]: val }));

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const path = await uploadImage(file);
      set("image", path);
    } catch { setError("Upload failed."); }
    finally { setUploading(false); }
  };

  const setPara    = (i: number, v: string) =>
    setForm((p) => { const arr = [...p.paragraphs]; arr[i] = v; return { ...p, paragraphs: arr }; });
  const addPara    = () => setForm((p) => ({ ...p, paragraphs: [...p.paragraphs, ""] }));
  const removePara = (i: number) =>
    setForm((p) => ({ ...p, paragraphs: p.paragraphs.filter((_, idx) => idx !== i) }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setError(""); setSaved(false);
    try {
      const res = await fetch("/api/admin/about", {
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

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-900">About Section</h1>
        <p className="text-sm text-gray-400 mt-0.5">Edit the content shown in the "Who We Are" section on the homepage.</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-theme-xs space-y-6">

        {/* Heading fields */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Heading</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-gray-400">White part</label>
              <input type="text" value={form.heading_white}
                onChange={(e) => set("heading_white", e.target.value)}
                placeholder="Who We" className={inputClass} />
              <p className="text-xs text-gray-300">No need to add a trailing space — it's added automatically.</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-gray-400">Orange part</label>
              <input type="text" value={form.heading_orange}
                onChange={(e) => set("heading_orange", e.target.value)}
                placeholder="Are." className={inputClass} />
            </div>
          </div>
        </div>

        {/* Paragraphs */}
        <Field label="Paragraphs" hint="Each paragraph is shown as a separate block of text">
          <div className="space-y-3">
            {form.paragraphs.map((p, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="flex-1 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Paragraph {i + 1}</span>
                    {form.paragraphs.length > 1 && (
                      <button type="button" onClick={() => removePara(i)}
                        className="text-xs text-red-400 hover:text-red-500 transition-colors">
                        Remove
                      </button>
                    )}
                  </div>
                  <textarea value={p} onChange={(e) => setPara(i, e.target.value)} rows={3}
                    placeholder={`Paragraph ${i + 1}…`}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 resize-none" />
                </div>
              </div>
            ))}
            <button type="button" onClick={addPara}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:text-brand-600 transition-colors">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add Paragraph
            </button>
          </div>
        </Field>

        {/* Image */}
        <Field label="Image" hint="Shown on the left of the About section on the homepage">
          <div className="flex items-center gap-4">
            <div className="shrink-0 h-24 w-24 rounded-xl border border-gray-200 bg-gray-950 flex items-center justify-center overflow-hidden">
              {form.image ? (
                <img src={form.image} alt="About preview" className="h-full w-full object-cover" />
              ) : (
                <span className="text-xs text-white/20">No image</span>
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
                  </svg>Upload Image</>
                )}
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
              <input type="text" value={form.image} onChange={(e) => set("image", e.target.value)}
                placeholder="/images/about.webp" className={inputClass} />
            </div>
          </div>
        </Field>

        {/* CTA Button */}
        <div className="border-t border-gray-100 pt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">CTA Button <span className="normal-case font-normal text-gray-300">(optional — leave blank to hide)</span></p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Button Label">
              <input type="text" value={form.cta_text}
                onChange={(e) => set("cta_text", e.target.value)}
                placeholder="Learn More" className={inputClass} />
            </Field>
            <Field label="Button Link">
              <input type="text" value={form.cta_link}
                onChange={(e) => set("cta_link", e.target.value)}
                placeholder="/about or https://…" className={inputClass} />
            </Field>
          </div>
          {form.cta_text && (
            <div className="mt-3">
              <button type="button"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white pointer-events-none"
                style={{ background: "#f97316" }}>
                {form.cta_text}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
              <p className="text-xs text-gray-300 mt-1.5">Preview of how the button will look</p>
            </div>
          )}
        </div>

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
