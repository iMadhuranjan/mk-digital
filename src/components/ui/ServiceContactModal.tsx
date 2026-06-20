"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const ICONS = {
  user:  "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  mail:  "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  phone: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
  msg:   "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
};

function Field({ label, type = "text", placeholder, value, onChange, textarea, iconPath }: {
  label: string; type?: string; placeholder: string;
  value: string; onChange: (v: string) => void;
  textarea?: boolean; iconPath: string;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <label style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: focused ? "#f97316" : "rgba(255,255,255,0.7)", fontWeight: 600, transition: "color 0.2s", fontFamily: "var(--font-body)" }}>
        {label}
      </label>
      <div className="field-beam-outer">
        <div className="field-beam-rotator" />
        <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: textarea ? "flex-start" : "center", gap: 10, background: "#141212", borderRadius: "11.5px", padding: textarea ? "12px 14px" : "0 14px" }}>
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={focused ? "#f97316" : "rgba(255,255,255,0.28)"} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.2s", flexShrink: 0, marginTop: textarea ? 2 : 0 }}>
            <path d={iconPath} />
          </svg>
          {textarea ? (
            <textarea rows={3} placeholder={placeholder} value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
              className="mk-textarea"
              style={{ flex: 1, background: "transparent", border: "none", outline: "none", fontSize: 14, fontFamily: "var(--font-body)", color: "#fff", resize: "none", lineHeight: 1.6 }} />
          ) : (
            <input type={type} placeholder={placeholder} value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
              className="mk-input"
              style={{ flex: 1, background: "transparent", border: "none", outline: "none", fontSize: 14, fontFamily: "var(--font-body)", color: "#fff", padding: "13px 0" }} />
          )}
        </div>
      </div>
    </div>
  );
}

interface Props {
  open: boolean;
  onClose: () => void;
  plan?: string;
  service?: string;
  source?: string;
}

export function ServiceContactModal({ open, onClose, plan = "", service = "", source = "service-page" }: Props) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [hov, setHov] = useState(false);
  const hpRef = useRef<HTMLInputElement>(null);
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const [utms, setUtms] = useState({ utm_source: "", utm_medium: "", utm_campaign: "", utm_term: "", utm_content: "" });
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setUtms({ utm_source: p.get("utm_source") ?? "", utm_medium: p.get("utm_medium") ?? "", utm_campaign: p.get("utm_campaign") ?? "", utm_term: p.get("utm_term") ?? "", utm_content: p.get("utm_content") ?? "" });
  }, []);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Reset form when closed
  useEffect(() => {
    if (!open) { setTimeout(() => { setForm({ name: "", email: "", phone: "", message: "" }); setStatus("idle"); setErrorMsg(""); }, 300); }
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setStatus("sending"); setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, _hp: hpRef.current?.value ?? "", source, referrer: document.referrer, selected_plan: plan, service_name: service, ...utms }),
      });
      if (!res.ok) { const d = await res.json().catch(() => ({})); throw new Error(d.error ?? "Something went wrong."); }
      setStatus("sent");
    } catch (err: any) { setStatus("error"); setErrorMsg(err?.message ?? "Something went wrong."); }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[9990] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.78)", backdropFilter: "blur(12px)" }}
        >
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.32, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            style={{ background: "#111010", borderRadius: 20, border: "1px solid rgba(249,115,22,0.18)", boxShadow: "0 32px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(249,115,22,0.06)", width: "100%", maxWidth: 520, overflow: "hidden" }}
          >
            {/* Top line */}
            <div style={{ height: 2, background: "linear-gradient(to right, rgba(249,115,22,0.7), rgba(249,115,22,0.2), transparent)" }} />

            <div style={{ padding: "clamp(24px,4vw,36px)" }}>
              {/* Header */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
                <div>
                  <p className="font-body" style={{ fontSize: 9, letterSpacing: "0.32em", textTransform: "uppercase", color: "rgba(249,115,22,0.7)", marginBottom: 8 }}>
                    {plan ? `Selected: ${plan}` : "Get a Free Quote"}
                  </p>
                  <h3 className="font-heading font-black" style={{ fontSize: "clamp(1.4rem,3vw,1.9rem)", color: "#fff", lineHeight: 1.1 }}>
                    Let&apos;s get started
                  </h3>
                  {service && <p className="font-body" style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", marginTop: 6 }}>{service}</p>}
                </div>
                <button onClick={onClose} style={{ width: 36, height: 36, borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                  <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={2} strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>

              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}
                    style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "24px 0" }}>
                    <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }} style={{ position: "relative", marginBottom: 24 }}>
                      <motion.div animate={{ scale: [1, 1.55], opacity: [0.5, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", delay: 0.3 }} style={{ position: "absolute", inset: -10, borderRadius: 24, border: "1.5px solid rgba(249,115,22,0.4)" }} />
                      <div style={{ width: 72, height: 72, borderRadius: 18, background: "linear-gradient(145deg, rgba(249,115,22,0.18), rgba(249,115,22,0.08))", border: "1.5px solid rgba(249,115,22,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width={30} height={30} viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
                          <motion.path d="M20 6 9 17 4 12" stroke="#f97316" strokeWidth={2.2} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.5, delay: 0.35 }} />
                        </svg>
                      </div>
                    </motion.div>
                    <h3 className="font-heading font-black" style={{ fontSize: "1.6rem", color: "#fff", marginBottom: 10 }}>Message sent!</h3>
                    <p className="font-body" style={{ fontSize: 13.5, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, maxWidth: 280 }}>We&apos;ll get back to you within 24 hours with a custom proposal.</p>
                    <button onClick={onClose} style={{ marginTop: 24, padding: "10px 28px", borderRadius: 999, background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.3)", color: "#f97316", fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Close</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {/* Honeypot */}
                    <div style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }} aria-hidden="true">
                      <input ref={hpRef} type="text" name="_hp" tabIndex={-1} autoComplete="off" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Your name" placeholder="Raj Sharma" value={form.name} onChange={set("name")} iconPath={ICONS.user} />
                      <Field label="Email" type="email" placeholder="you@company.com" value={form.email} onChange={set("email")} iconPath={ICONS.mail} />
                    </div>
                    <Field label="Phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={set("phone")} iconPath={ICONS.phone} />
                    <Field label="Tell us about your project" placeholder="What do you need help with? Any specific requirements…" value={form.message} onChange={set("message")} textarea iconPath={ICONS.msg} />

                    {status === "error" && errorMsg && (
                      <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 12, padding: "10px 14px" }}>
                        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth={2} strokeLinecap="round" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                        <span className="font-body" style={{ fontSize: 13, color: "rgba(239,68,68,0.9)" }}>{errorMsg}</span>
                      </div>
                    )}

                    {/* Submit */}
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} style={{ display: "inline-flex", alignSelf: "flex-start", position: "relative", padding: "1.5px", borderRadius: 999, background: "rgba(255,255,255,0.14)", overflow: "hidden", opacity: status === "sending" ? 0.7 : 1 }}>
                      <motion.div style={{ position: "absolute", inset: "-120%", background: "conic-gradient(from 0deg, transparent 0deg, transparent 312deg, rgba(255,255,255,0.88) 356deg, transparent 360deg)" }} animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />
                      <button type="submit" disabled={status === "sending"} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                        style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "12px 28px", borderRadius: 999, background: "linear-gradient(135deg, #ff8c38 0%, #e05c00 100%)", border: "none", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)", cursor: "pointer" }}>
                        {status === "sending" ? (
                          <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" style={{ animation: "spin 0.85s linear infinite" }}><path d="M12 2a10 10 0 0 1 10 10"/></svg>
                        ) : null}
                        <span className="font-body font-bold" style={{ fontSize: 14, color: "#fff" }}>
                          {status === "sending" ? "Sending…" : "Send Message"}
                        </span>
                        {status !== "sending" && (
                          <motion.svg animate={{ x: hov ? 4 : 0 }} transition={{ duration: 0.2 }} width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                          </motion.svg>
                        )}
                      </button>
                    </motion.div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
