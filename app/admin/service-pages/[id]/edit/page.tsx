"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { uploadImage } from "@/src/admin/lib/apiHelper";

interface PricingTier {
  name: string; is_recommended: boolean; old_price: string;
  price: string; price_note: string; features: string[]; cta_label: string;
}
interface Feature    { icon: string; title: string; description: string; }
interface ProcessStep { title: string; description: string; }
interface FaqItem    { question: string; answer: string; }

const EMPTY_TIER: PricingTier   = { name: "", is_recommended: false, old_price: "", price: "", price_note: "one-time", features: [""], cta_label: "Get Started" };
const EMPTY_FEAT: Feature       = { icon: "", title: "", description: "" };
const EMPTY_STEP: ProcessStep   = { title: "", description: "" };
const EMPTY_FAQ:  FaqItem       = { question: "", answer: "" };

/* ── Reusable section wrapper ─────────────────────────────── */
function Section({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/60">
        <h2 className="text-sm font-bold text-gray-700">{title}</h2>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
      <div className="divide-y divide-gray-100">{children}</div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 px-5 py-3.5">
      <label className="w-36 shrink-0 text-sm font-semibold text-gray-600 pt-0.5">{label}</label>
      <div className="flex-1">{children}</div>
    </div>
  );
}

const inputCls = "w-full text-sm text-gray-900 bg-transparent border-0 outline-none placeholder:text-gray-300";
const textareaCls = "w-full text-sm text-gray-900 bg-transparent border-0 outline-none placeholder:text-gray-300 resize-none";

/* ── Add button ───────────────────────────────────────────── */
function AddBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}
      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:text-brand-600 transition-colors cursor-pointer mt-1">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      {label}
    </button>
  );
}

function RemoveBtn({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}
      className="shrink-0 flex h-7 w-7 items-center justify-center rounded-lg text-gray-300 hover:bg-red-50 hover:text-red-400 transition-colors cursor-pointer">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  );
}

/* ── Main edit page ───────────────────────────────────────── */
export default function EditServicePage() {
  const { id } = useParams<{ id: string }>();
  const router  = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving,  setSaving]  = useState(false);
  const [saved,   setSaved]   = useState(false);
  const [error,   setError]   = useState("");

  /* form state */
  const [slug,            setSlug]           = useState("");
  const [isPublished,     setIsPublished]     = useState(false);
  const [heroBadge,       setHeroBadge]       = useState("");
  const [heroHeading,     setHeroHeading]     = useState("");
  const [heroSubtext,     setHeroSubtext]     = useState("");
  const [heroCtaLabel,    setHeroCtaLabel]    = useState("Get a Free Quote");
  const [aboutHeading,    setAboutHeading]    = useState("");
  const [aboutBody,       setAboutBody]       = useState("");
  const [aboutImage,      setAboutImage]      = useState("");
  const [uploadingAbout,  setUploadingAbout]  = useState(false);
  const aboutFileRef = useRef<HTMLInputElement>(null);
  const [features,        setFeatures]        = useState<Feature[]>([{ ...EMPTY_FEAT }]);
  const [processHeading,  setProcessHeading]  = useState("How We Do It");
  const [processSteps,    setProcessSteps]    = useState<ProcessStep[]>([{ ...EMPTY_STEP }]);
  const [pricingHeading,  setPricingHeading]  = useState("Simple, Transparent Pricing");
  const [pricingTiers,    setPricingTiers]    = useState<PricingTier[]>([{ ...EMPTY_TIER }]);
  const [faqs,            setFaqs]            = useState<FaqItem[]>([{ ...EMPTY_FAQ }]);
  const [metaTitle,       setMetaTitle]       = useState("");
  const [metaDesc,        setMetaDesc]        = useState("");

  const load = useCallback(() => {
    setLoading(true);
    fetch(`/api/admin/service-pages/id/${id}`)
      .then((r) => { if (!r.ok) throw new Error("Not found"); return r.json(); })
      .then((d) => {
        setSlug(d.slug ?? "");
        setIsPublished(d.is_published ?? false);
        setHeroBadge(d.hero_badge ?? "");
        setHeroHeading(d.hero_heading ?? "");
        setHeroSubtext(d.hero_subtext ?? "");
        setHeroCtaLabel(d.hero_cta_label ?? "Get a Free Quote");
        setAboutHeading(d.about_heading ?? "");
        setAboutBody(d.about_body ?? "");
        setAboutImage(d.about_image ?? "");
        setFeatures(d.features?.length     ? d.features     : [{ ...EMPTY_FEAT }]);
        setProcessHeading(d.process_heading ?? "How We Do It");
        setProcessSteps(d.process_steps?.length ? d.process_steps : [{ ...EMPTY_STEP }]);
        setPricingHeading(d.pricing_heading ?? "Simple, Transparent Pricing");
        setPricingTiers(d.pricing_tiers?.length ? d.pricing_tiers : [{ ...EMPTY_TIER }]);
        setFaqs(d.faqs?.length ? d.faqs : [{ ...EMPTY_FAQ }]);
        setMetaTitle(d.meta_title ?? "");
        setMetaDesc(d.meta_description ?? "");
      })
      .catch(() => router.push("/admin/service-pages"))
      .finally(() => setLoading(false));
  }, [id, router]);

  useEffect(() => { load(); }, [load]);

  async function handleSave() {
    setSaving(true); setError(""); setSaved(false);
    try {
      const res = await fetch(`/api/admin/service-pages/id/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          is_published: isPublished,
          hero_badge: heroBadge, hero_heading: heroHeading,
          hero_subtext: heroSubtext, hero_cta_label: heroCtaLabel,
          about_heading: aboutHeading, about_body: aboutBody, about_image: aboutImage,
          features, process_heading: processHeading, process_steps: processSteps,
          pricing_heading: pricingHeading, pricing_tiers: pricingTiers,
          faqs, meta_title: metaTitle, meta_description: metaDesc,
        }),
      });
      if (!res.ok) throw new Error("Failed to save");
      setSaved(true); setTimeout(() => setSaved(false), 3000);
    } catch (e: any) {
      setError(e?.message ?? "Something went wrong");
    } finally { setSaving(false); }
  }

  async function handleAboutImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAbout(true);
    try {
      const path = await uploadImage(file);
      setAboutImage(path);
    } catch {
      setError("Image upload failed.");
    } finally {
      setUploadingAbout(false);
    }
  }

  /* ── Helpers for array fields ─────────────────────────── */
  function updateFeat(i: number, k: keyof Feature, v: string) {
    setFeatures((f) => f.map((r, idx) => idx === i ? { ...r, [k]: v } : r));
  }
  function updateStep(i: number, k: keyof ProcessStep, v: string) {
    setProcessSteps((s) => s.map((r, idx) => idx === i ? { ...r, [k]: v } : r));
  }
  function updateTier(i: number, k: keyof PricingTier, v: string | boolean | string[]) {
    setPricingTiers((t) => t.map((r, idx) => idx === i ? { ...r, [k]: v } : r));
  }
  function updateTierFeature(ti: number, fi: number, v: string) {
    setPricingTiers((t) => t.map((r, idx) => idx === ti
      ? { ...r, features: r.features.map((f, fIdx) => fIdx === fi ? v : f) }
      : r));
  }
  function updateFaq(i: number, k: keyof FaqItem, v: string) {
    setFaqs((f) => f.map((r, idx) => idx === i ? { ...r, [k]: v } : r));
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="h-8 w-8 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
    </div>
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/admin/service-pages" className="shrink-0 text-gray-400 hover:text-gray-600 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </Link>
          <div className="min-w-0">
            <h1 className="text-xl font-bold text-gray-900 truncate">{heroHeading || "Edit Service Page"}</h1>
            <p className="text-xs text-gray-400 font-mono mt-0.5">/services/{slug}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {saved  && <span className="flex items-center gap-1.5 text-sm font-medium text-green-600"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>Saved</span>}
          {error  && <span className="text-sm font-medium text-red-500">{error}</span>}
          <a href={`/services/${slug}`} target="_blank" className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            View
          </a>
          <button onClick={handleSave} disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors cursor-pointer">
            {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </div>

      {/* ── Basic info ─────────────────────────────────────── */}
      <Section title="Basic Info">
        <Row label="URL Slug">
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gray-300 font-mono">/services/</span>
            <input value={slug} disabled
              className="flex-1 text-sm text-gray-400 font-mono bg-gray-50 rounded-lg px-2 py-1 border border-gray-100 cursor-not-allowed select-none outline-none" />
            <span className="text-xs text-gray-300 italic ml-1">locked</span>
          </div>
        </Row>
        <Row label="Published">
          <button type="button" onClick={() => setIsPublished((v) => !v)}
            className={`relative inline-flex h-6 w-11 rounded-full border-2 transition-colors cursor-pointer ${isPublished ? "bg-brand-500 border-brand-500" : "bg-gray-200 border-gray-200"}`}>
            <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform mt-px ${isPublished ? "translate-x-5" : "translate-x-0.5"}`} />
          </button>
          <span className="ml-2.5 text-xs text-gray-400">{isPublished ? "Visible on site" : "Draft — not visible"}</span>
        </Row>
      </Section>

      {/* ── Hero ───────────────────────────────────────────── */}
      <Section title="Hero Section" sub="Top of the service page">
        <Row label="Badge"><input value={heroBadge} onChange={(e) => setHeroBadge(e.target.value)} placeholder="e.g. Our Expertise" className={inputCls} /></Row>
        <Row label="Heading"><input value={heroHeading} onChange={(e) => setHeroHeading(e.target.value)} placeholder="e.g. Web Design & Development" className={inputCls} /></Row>
        <Row label="Subtext"><textarea value={heroSubtext} onChange={(e) => setHeroSubtext(e.target.value)} rows={3} placeholder="Short description of the service…" className={textareaCls} /></Row>
        <Row label="CTA Button"><input value={heroCtaLabel} onChange={(e) => setHeroCtaLabel(e.target.value)} placeholder="Get a Free Quote" className={inputCls} /></Row>
      </Section>

      {/* ── About ──────────────────────────────────────────── */}
      <Section title="About This Service" sub="Heading + paragraph explaining what the service is">
        <Row label="Heading"><input value={aboutHeading} onChange={(e) => setAboutHeading(e.target.value)} placeholder="e.g. About Our Web Design Service" className={inputCls} /></Row>
        <Row label="Body"><textarea value={aboutBody} onChange={(e) => setAboutBody(e.target.value)} rows={5} placeholder="Explain what this service is, who it's for, and why it matters…" className={textareaCls} /></Row>
        <Row label="Image">
          <div className="flex items-center gap-4">
            <div className="shrink-0 h-20 w-20 rounded-xl border border-gray-200 bg-gray-950 flex items-center justify-center overflow-hidden">
              {aboutImage ? (
                <img src={aboutImage} alt="About preview" className="h-full w-full object-cover" />
              ) : (
                <span className="text-xs text-white/20">No image</span>
              )}
            </div>
            <div className="flex-1 space-y-2">
              <button type="button" onClick={() => aboutFileRef.current?.click()} disabled={uploadingAbout}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors">
                {uploadingAbout ? (
                  <><span className="h-3.5 w-3.5 rounded-full border-2 border-gray-400 border-t-brand-500 animate-spin" />Uploading…</>
                ) : (
                  <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>Upload Image</>
                )}
              </button>
              <input ref={aboutFileRef} type="file" accept="image/*" className="hidden" onChange={handleAboutImageUpload} />
              <input type="text" value={aboutImage} onChange={(e) => setAboutImage(e.target.value)}
                placeholder="/images/about.webp" className={inputCls} />
            </div>
          </div>
        </Row>
      </Section>

      {/* ── Features ───────────────────────────────────────── */}
      <Section title="What's Included" sub="Features / deliverables for this service">
        {features.map((f, i) => (
          <div key={i} className="px-5 py-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-300 w-4">{i + 1}</span>
              <input value={f.title} onChange={(e) => updateFeat(i, "title", e.target.value)} placeholder="Feature title" className="flex-1 text-sm font-semibold text-gray-800 bg-transparent border-0 outline-none placeholder:text-gray-300" />
              <RemoveBtn onClick={() => setFeatures((a) => a.filter((_, idx) => idx !== i))} />
            </div>
            <textarea value={f.description} onChange={(e) => updateFeat(i, "description", e.target.value)} rows={2} placeholder="Short description…" className="w-full text-sm text-gray-500 bg-transparent border-0 outline-none placeholder:text-gray-300 resize-none pl-6" />
          </div>
        ))}
        <div className="px-5 py-3">
          <AddBtn label="Add Feature" onClick={() => setFeatures((a) => [...a, { ...EMPTY_FEAT }])} />
        </div>
      </Section>

      {/* ── Process ────────────────────────────────────────── */}
      <Section title="How We Do It" sub="Step-by-step process for this service">
        <Row label="Section Heading">
          <input value={processHeading} onChange={(e) => setProcessHeading(e.target.value)} placeholder="How We Do It" className={inputCls} />
        </Row>
        {processSteps.map((s, i) => (
          <div key={i} className="px-5 py-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-brand-400 w-6 shrink-0">0{i + 1}</span>
              <input value={s.title} onChange={(e) => updateStep(i, "title", e.target.value)} placeholder="Step title" className="flex-1 text-sm font-semibold text-gray-800 bg-transparent border-0 outline-none placeholder:text-gray-300" />
              <RemoveBtn onClick={() => setProcessSteps((a) => a.filter((_, idx) => idx !== i))} />
            </div>
            <textarea value={s.description} onChange={(e) => updateStep(i, "description", e.target.value)} rows={2} placeholder="What happens in this step…" className="w-full text-sm text-gray-500 bg-transparent border-0 outline-none placeholder:text-gray-300 resize-none pl-8" />
          </div>
        ))}
        <div className="px-5 py-3">
          <AddBtn label="Add Step" onClick={() => setProcessSteps((a) => [...a, { ...EMPTY_STEP }])} />
        </div>
      </Section>

      {/* ── Pricing ────────────────────────────────────────── */}
      <Section title="Pricing" sub="Add as many tiers as needed. Mark one as Recommended.">
        <Row label="Section Heading">
          <input value={pricingHeading} onChange={(e) => setPricingHeading(e.target.value)} placeholder="Simple, Transparent Pricing" className={inputCls} />
        </Row>
        {pricingTiers.map((t, ti) => (
          <div key={ti} className={`px-5 py-4 space-y-3 ${t.is_recommended ? "bg-brand-50/30" : ""}`}>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-300 w-4">{ti + 1}</span>
              <input value={t.name} onChange={(e) => updateTier(ti, "name", e.target.value)} placeholder="Tier name (e.g. Starter)" className="flex-1 text-sm font-bold text-gray-800 bg-transparent border-0 outline-none placeholder:text-gray-300" />
              <button type="button" onClick={() => updateTier(ti, "is_recommended", !t.is_recommended)}
                className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${t.is_recommended ? "bg-brand-500 text-white border-brand-500" : "text-gray-400 border-gray-200 hover:border-brand-300"}`}>
                {t.is_recommended ? "★ Recommended" : "Set Recommended"}
              </button>
              <RemoveBtn onClick={() => setPricingTiers((a) => a.filter((_, idx) => idx !== ti))} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pl-5">
              <div>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Old Price</p>
                <input value={t.old_price} onChange={(e) => updateTier(ti, "old_price", e.target.value)} placeholder="₹49,999" className="w-full text-sm text-gray-500 line-through bg-transparent border-0 outline-none placeholder:text-gray-300" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Price</p>
                <input value={t.price} onChange={(e) => updateTier(ti, "price", e.target.value)} placeholder="₹29,999" className="w-full text-sm font-bold text-gray-800 bg-transparent border-0 outline-none placeholder:text-gray-300" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Price Note</p>
                <input value={t.price_note} onChange={(e) => updateTier(ti, "price_note", e.target.value)} placeholder="one-time / per month" className="w-full text-sm text-gray-500 bg-transparent border-0 outline-none placeholder:text-gray-300" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">CTA Label</p>
                <input value={t.cta_label} onChange={(e) => updateTier(ti, "cta_label", e.target.value)} placeholder="Get Started" className="w-full text-sm text-gray-700 bg-transparent border-0 outline-none placeholder:text-gray-300" />
              </div>
            </div>
            <div className="pl-5 space-y-1">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Features included</p>
              {t.features.map((f, fi) => (
                <div key={fi} className="flex items-center gap-2">
                  <span className="text-gray-300 text-xs">✓</span>
                  <input value={f} onChange={(e) => updateTierFeature(ti, fi, e.target.value)} placeholder="Feature description" className="flex-1 text-sm text-gray-700 bg-transparent border-0 outline-none placeholder:text-gray-300" />
                  <RemoveBtn onClick={() => updateTier(ti, "features", t.features.filter((_, idx) => idx !== fi))} />
                </div>
              ))}
              <AddBtn label="Add feature" onClick={() => updateTier(ti, "features", [...t.features, ""])} />
            </div>
          </div>
        ))}
        <div className="px-5 py-3">
          <AddBtn label="Add Pricing Tier" onClick={() => setPricingTiers((a) => [...a, { ...EMPTY_TIER }])} />
        </div>
      </Section>

      {/* ── FAQ ────────────────────────────────────────────── */}
      <Section title="FAQ" sub="Frequently asked questions for this service">
        {faqs.map((f, i) => (
          <div key={i} className="px-5 py-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-300 w-4">Q</span>
              <input value={f.question} onChange={(e) => updateFaq(i, "question", e.target.value)} placeholder="Question…" className="flex-1 text-sm font-semibold text-gray-800 bg-transparent border-0 outline-none placeholder:text-gray-300" />
              <RemoveBtn onClick={() => setFaqs((a) => a.filter((_, idx) => idx !== i))} />
            </div>
            <textarea value={f.answer} onChange={(e) => updateFaq(i, "answer", e.target.value)} rows={2} placeholder="Answer…" className="w-full text-sm text-gray-500 bg-transparent border-0 outline-none placeholder:text-gray-300 resize-none pl-6" />
          </div>
        ))}
        <div className="px-5 py-3">
          <AddBtn label="Add FAQ" onClick={() => setFaqs((a) => [...a, { ...EMPTY_FAQ }])} />
        </div>
      </Section>

      {/* ── SEO ────────────────────────────────────────────── */}
      <Section title="SEO" sub="Meta title and description for search engines">
        <Row label="Meta Title"><input value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} placeholder="Web Design Services in India | MK Digital" className={inputCls} /></Row>
        <Row label="Meta Description"><textarea value={metaDesc} onChange={(e) => setMetaDesc(e.target.value)} rows={3} placeholder="Short description shown in Google search results (150–160 chars)…" className={textareaCls} /></Row>
      </Section>

      {/* Bottom save bar */}
      <div className="flex items-center justify-between pt-2 pb-8">
        <Link href="/admin/service-pages" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">← Back to list</Link>
        <button onClick={handleSave} disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors cursor-pointer">
          {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
          {saving ? "Saving…" : "Save Changes"}
        </button>
      </div>

    </div>
  );
}
