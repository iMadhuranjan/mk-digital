"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const PRESET_SLUGS = [
  { label: "Web Design & Development", slug: "web-design-development" },
  { label: "E-commerce Solutions",     slug: "ecommerce-solutions"     },
  { label: "SEO & Content Marketing",  slug: "seo-content-marketing"   },
  { label: "Paid Advertising",         slug: "paid-advertising"        },
  { label: "AI Chatbot & Automation",  slug: "ai-chatbot-automation"   },
  { label: "Social Media Management",  slug: "social-media-management" },
  { label: "Branding & Identity",      slug: "branding-identity"       },
];

export default function CreateServicePage() {
  const router = useRouter();
  const [name, setName]   = useState("");
  const [slug, setSlug]   = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleNameChange(val: string) {
    setName(val);
    setSlug(val.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-"));
  }

  function pickPreset(p: { label: string; slug: string }) {
    setName(p.label);
    setSlug(p.slug);
    setError("");
  }

  async function handleCreate() {
    setError("");
    if (!slug.trim()) { setError("Slug is required"); return; }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/service-pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: slug.trim(), hero_heading: name.trim() || slug.trim() }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setError(d.error ?? "Failed to create"); return;
      }
      const created = await res.json();
      router.push(`/admin/service-pages/${created._id}/edit`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/service-pages" className="text-gray-400 hover:text-gray-600 transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">New Service Page</h1>
          <p className="text-sm text-gray-400 mt-0.5">Choose a preset or enter a custom name.</p>
        </div>
      </div>

      {/* Presets */}
      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/60">
          <h2 className="text-sm font-bold text-gray-700">Quick Presets</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {PRESET_SLUGS.map((p) => (
            <button
              key={p.slug}
              onClick={() => pickPreset(p)}
              className={`w-full flex items-center justify-between px-5 py-3.5 text-left hover:bg-gray-50 transition-colors cursor-pointer ${
                slug === p.slug ? "bg-brand-50/60" : ""
              }`}
            >
              <span className={`text-sm font-semibold ${slug === p.slug ? "text-brand-600" : "text-gray-700"}`}>{p.label}</span>
              <span className="font-mono text-xs text-gray-300">/services/{p.slug}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Custom name */}
      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/60">
          <h2 className="text-sm font-bold text-gray-700">Custom</h2>
        </div>
        <div className="divide-y divide-gray-100">
          <div className="flex items-center gap-4 px-5 py-3.5">
            <label className="w-32 shrink-0 text-sm font-semibold text-gray-600">Service Name</label>
            <input
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. Email Marketing"
              className="flex-1 text-sm text-gray-900 bg-transparent border-0 outline-none placeholder:text-gray-300"
            />
          </div>
          <div className="flex items-center gap-4 px-5 py-3.5">
            <label className="w-32 shrink-0 text-sm font-semibold text-gray-600">URL Slug</label>
            <div className="flex items-center gap-1 flex-1">
              <span className="text-xs text-gray-300 font-mono">/services/</span>
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-"))}
                placeholder="email-marketing"
                className="flex-1 text-sm text-gray-700 font-mono bg-transparent border-0 outline-none placeholder:text-gray-300"
              />
            </div>
          </div>
        </div>
      </div>

      {error && <p className="text-sm font-medium text-red-500">{error}</p>}

      <div className="flex items-center gap-3">
        <Link href="/admin/service-pages" className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
          Cancel
        </Link>
        <button
          onClick={handleCreate}
          disabled={saving || !slug.trim()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-500 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors cursor-pointer"
        >
          {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
          {saving ? "Creating…" : "Create & Edit"}
        </button>
      </div>
    </div>
  );
}
