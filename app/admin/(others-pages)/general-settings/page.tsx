"use client";

import { useCallback, useEffect, useState } from "react";

const FIELDS: { key: string; label: string; placeholder: string; type?: string }[] = [
  { key: "phone",     label: "Phone Number",     placeholder: "+91 98765 43210",              type: "tel"   },
  { key: "whatsapp",  label: "WhatsApp Link",     placeholder: "https://wa.me/919876543210"             },
  { key: "email",     label: "Email Address",     placeholder: "hello@mkdigital.in",           type: "email" },
  { key: "address",   label: "Address",           placeholder: "India · Available worldwide"             },
  { key: "instagram", label: "Instagram URL",     placeholder: "https://instagram.com/mkdigital"        },
  { key: "linkedin",  label: "LinkedIn URL",      placeholder: "https://linkedin.com/company/mkdigital" },
  { key: "facebook",  label: "Facebook URL",      placeholder: "https://facebook.com/mkdigital"         },
  { key: "twitter",   label: "Twitter / X URL",   placeholder: "https://x.com/mkdigital"                },
  { key: "youtube",   label: "YouTube URL",       placeholder: "https://youtube.com/@mkdigital"         },
];

const EMPTY = Object.fromEntries(FIELDS.map((f) => [f.key, ""])) as Record<string, string>;

export default function GeneralSettingsPage() {
  const [form, setForm]     = useState<Record<string, string>>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);
  const [saved, setSaved]     = useState(false);
  const [error, setError]     = useState("");

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/admin/general-settings")
      .then((r) => r.json())
      .then((d) => {
        const filled = { ...EMPTY };
        for (const f of FIELDS) filled[f.key] = d[f.key] ?? "";
        setForm(filled);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSave = async () => {
    setSaving(true); setError(""); setSaved(false);
    try {
      const res = await fetch("/api/admin/general-settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to save");
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="h-8 w-8 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
    </div>
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">General Settings</h1>
          <p className="text-sm text-gray-400 mt-0.5">Phone, email, address and social links used across the website.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors"
        >
          {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
          {saving ? "Saving…" : "Save Settings"}
        </button>
      </div>

      {saved && (
        <p className="flex items-center gap-1.5 text-sm font-medium text-green-600">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          Saved — changes will appear on the website.
        </p>
      )}
      {error && <p className="text-sm font-medium text-red-500">{error}</p>}

      {/* Contact Details */}
      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/60">
          <h2 className="text-sm font-bold text-gray-700">Contact Details</h2>
          <p className="text-xs text-gray-400 mt-0.5">Shown in Navbar, Hero, Footer and Contact section.</p>
        </div>
        <div className="divide-y divide-gray-100">
          {FIELDS.slice(0, 4).map((field) => (
            <div key={field.key} className="flex items-center gap-4 px-5 py-3.5">
              <label className="w-36 shrink-0 text-sm font-semibold text-gray-600">{field.label}</label>
              <input
                type={field.type ?? "text"}
                value={form[field.key]}
                onChange={set(field.key)}
                placeholder={field.placeholder}
                className="flex-1 text-sm text-gray-900 bg-transparent border-0 outline-none placeholder:text-gray-300"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Social Links */}
      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/60">
          <h2 className="text-sm font-bold text-gray-700">Social Links</h2>
          <p className="text-xs text-gray-400 mt-0.5">Shown in Footer. WhatsApp also used in Navbar &quot;Let&apos;s Talk&quot; button.</p>
        </div>
        <div className="divide-y divide-gray-100">
          {FIELDS.slice(4).map((field) => (
            <div key={field.key} className="flex items-center gap-4 px-5 py-3.5">
              <label className="w-36 shrink-0 text-sm font-semibold text-gray-600">{field.label}</label>
              <input
                type="url"
                value={form[field.key]}
                onChange={set(field.key)}
                placeholder={field.placeholder}
                className="flex-1 text-sm text-gray-900 bg-transparent border-0 outline-none placeholder:text-gray-300"
              />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
