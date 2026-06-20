"use client";
import React, { useEffect, useRef, useState } from "react";

interface Props {
  /** Optional: pre-set the subject/context e.g. "SEO – Growth Plan" */
  context?: string;
  /** Optional: which page this is being submitted from */
  source?: string;
  /** Render the trigger button inline; when omitted the floating button is shown */
  trigger?: React.ReactNode;
  /** WhatsApp link e.g. https://wa.me/919876543210 */
  whatsappLink?: string;
}

interface FormState {
  name: string; email: string; phone: string; message: string;
}

function useUTM() {
  const [utms, setUtms] = useState({ utm_source: "", utm_medium: "", utm_campaign: "", utm_term: "", utm_content: "" });
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setUtms({
      utm_source:   p.get("utm_source")   ?? "",
      utm_medium:   p.get("utm_medium")   ?? "",
      utm_campaign: p.get("utm_campaign") ?? "",
      utm_term:     p.get("utm_term")     ?? "",
      utm_content:  p.get("utm_content")  ?? "",
    });
  }, []);
  return utms;
}

export function ContactModal({ context, source = "homepage", trigger, whatsappLink }: Props) {
  const [open, setOpen]       = useState(false);
  const [form, setForm]       = useState<FormState>({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone]       = useState(false);
  const [error, setError]     = useState("");
  const utms = useUTM();
  const firstInput = useRef<HTMLInputElement>(null);

  const openModal  = () => { setDone(false); setError(""); setOpen(true); };
  const closeModal = () => { if (!submitting) setOpen(false); };

  // Trap focus & close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeModal(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    setTimeout(() => firstInput.current?.focus(), 50);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const honeypot = (e.target as any)._hp?.value ?? "";
    setSubmitting(true); setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          _hp: honeypot,
          source,
          referrer: document.referrer,
          ...utms,
          ...(context ? { message: form.message ? `[${context}] ${form.message}` : `[${context}]` } : {}),
        }),
      });
      if (!res.ok) { const d = await res.json(); throw new Error(d.error ?? "Something went wrong."); }
      setDone(true);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong.");
    } finally { setSubmitting(false); }
  };

  const triggerEl = trigger ? (
    <span onClick={openModal} className="cursor-pointer">{trigger}</span>
  ) : (
    /* Floating button */
    <button onClick={openModal} aria-label="Contact us"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-orange-500/30 hover:bg-orange-600 transition-all hover:scale-105 active:scale-95">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
      Get a Quote
    </button>
  );

  return (
    <>
      {triggerEl}

      {open && (
        <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeModal} />

          {/* Panel */}
          <div className="relative z-10 w-full sm:max-w-lg bg-[#111] border border-white/10 rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[92dvh] overflow-y-auto">
            {/* Close */}
            <button onClick={closeModal}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-gray-400 transition-colors"
              aria-label="Close">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            {done ? (
              /* Success state */
              <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 border border-green-500/20">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Message Sent!</h3>
                  <p className="text-sm text-gray-400 mt-1">We'll get back to you within 24 hours.</p>
                </div>
                <button onClick={closeModal}
                  className="mt-2 rounded-xl bg-white/5 border border-white/10 px-6 py-2.5 text-sm font-medium text-gray-300 hover:bg-white/10 transition-colors">
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white">
                    {context ? `Let's talk — ${context}` : "Let's Work Together"}
                  </h2>
                  <p className="text-sm text-gray-400 mt-1">Fill this in and we'll reach out within 24 hours.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Honeypot — visually hidden, bots fill this */}
                  <div style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, overflow: "hidden" }} aria-hidden="true">
                    <label htmlFor="_hp">Leave this empty</label>
                    <input type="text" id="_hp" name="_hp" tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="m-name" className="block text-xs font-semibold text-gray-400 mb-1.5">Name *</label>
                      <input ref={firstInput} id="m-name" type="text" required value={form.name} onChange={update("name")} placeholder="Your name"
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-orange-500/60 focus:bg-white/8 transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="m-email" className="block text-xs font-semibold text-gray-400 mb-1.5">Email *</label>
                      <input id="m-email" type="email" required value={form.email} onChange={update("email")} placeholder="you@email.com"
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-orange-500/60 focus:bg-white/8 transition-colors" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="m-phone" className="block text-xs font-semibold text-gray-400 mb-1.5">Phone</label>
                    <input id="m-phone" type="tel" value={form.phone} onChange={update("phone")} placeholder="+91 98765 43210"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-orange-500/60 focus:bg-white/8 transition-colors" />
                  </div>

                  <div>
                    <label htmlFor="m-msg" className="block text-xs font-semibold text-gray-400 mb-1.5">Message</label>
                    <textarea id="m-msg" rows={4} value={form.message} onChange={update("message")} placeholder="Tell us a bit about your project…"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-orange-500/60 focus:bg-white/8 transition-colors resize-none" />
                  </div>

                  {error && (
                    <p className="text-sm text-red-400 flex items-center gap-1.5">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                      {error}
                    </p>
                  )}

                  <button type="submit" disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-orange-500 py-3.5 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-60 transition-all">
                    {submitting && <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />}
                    {submitting ? "Sending…" : "Send Message"}
                  </button>

                  {whatsappLink && (
                    <>
                      {/* Bordered "or" divider */}
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-white/10" />
                        <span className="text-[11px] font-medium text-gray-500 uppercase tracking-widest">or</span>
                        <div className="flex-1 h-px bg-white/10" />
                      </div>

                      {/* WhatsApp button */}
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2.5 rounded-xl border border-[#25d366]/30 bg-[#25d366]/10 py-3.5 text-sm font-bold text-[#25d366] hover:bg-[#25d366]/20 hover:border-[#25d366]/50 transition-all"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                        Chat on WhatsApp
                      </a>
                    </>
                  )}

                  <p className="text-center text-[11px] text-gray-600">We never share your details with anyone.</p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
