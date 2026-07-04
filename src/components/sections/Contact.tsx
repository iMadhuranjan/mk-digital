"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ── Icon paths ──────────────────────────────────── */
const ICONS = {
  user: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  mail: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  phone: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
  msg: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
};

function FieldError({ msg }: { msg: string }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          key={msg}
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          transition={{ duration: 0.2 }}
          className="font-body flex items-center gap-1.5"
          style={{ fontSize: 11.5, color: "#f87171", marginTop: 4 }}
        >
          <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth={2.5} strokeLinecap="round" style={{ flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

type FormKey = "name" | "email" | "phone" | "message";
type Errors = Record<FormKey, string>;

function validate(form: Record<FormKey, string>): Errors {
  const e: Errors = { name: "", email: "", phone: "", message: "" };
  if (!form.name.trim())                             e.name    = "Your name is required.";
  if (!form.email.trim())                            e.email   = "Email address is required.";
  else if (!EMAIL_RE.test(form.email.trim()))        e.email   = "Enter a valid email address.";
  if (!form.phone.trim())                            e.phone   = "Phone number is required.";
  else if (form.phone.replace(/\D/g, "").length < 10) e.phone  = "Enter a valid phone number (min 10 digits).";
  if (!form.message.trim())                          e.message = "Tell us about your project.";
  else if (form.message.trim().length < 10)          e.message = "Message must be at least 10 characters.";
  return e;
}

function hasErrors(e: Errors) { return Object.values(e).some(Boolean); }

function FieldIcon({ path, focused }: { path: string; focused: boolean }) {
  return (
    <svg
      width={15} height={15} viewBox="0 0 24 24" fill="none"
      stroke={focused ? "#f97316" : "rgba(255,255,255,0.28)"}
      strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
      style={{ transition: "stroke 0.22s ease", flexShrink: 0 }}
    >
      <path d={path} />
    </svg>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  textarea,
  iconPath,
  error,
}: {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  iconPath: string;
  error?: string;
}) {
  const [focused, setFocused] = useState(false);

  // Inner content — beam wrapper provides the revolving border
  const wrapStyle: React.CSSProperties = {
    position: "relative",
    zIndex: 1,
    display: "flex",
    alignItems: textarea ? "flex-start" : "center",
    gap: 12,
    background: "#141212",
    borderRadius: "11.5px",
    padding: textarea ? "14px 16px" : "0 16px",
  };

  const inputStyle: React.CSSProperties = {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    fontSize: 14,
    fontFamily: "var(--font-body)",
    color: "#fff",
    padding: textarea ? "0" : "14px 0",
    resize: "none" as const,
    lineHeight: 1.6,
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label
        className="font-body"
        style={{
          fontSize: 10,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: focused ? "#f97316" : "rgba(255,255,255,0.88)",
          transition: "color 0.22s ease",
          fontWeight: 600,
        }}
      >
        {label}
      </label>
      {/* Beam outer — rotating gradient border */}
      <div className="field-beam-outer">
        <div className="field-beam-rotator" />
        <div style={wrapStyle}>
          <div style={{ paddingTop: textarea ? 2 : 0, flexShrink: 0 }}>
            <FieldIcon path={iconPath} focused={focused} />
          </div>
          {textarea ? (
            <textarea
              className="mk-textarea"
              rows={4}
              placeholder={placeholder}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              style={{ ...inputStyle, paddingTop: 2 }}
            />
          ) : (
            <input
              className="mk-input"
              type={type}
              placeholder={placeholder}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              style={inputStyle}
            />
          )}
        </div>
      </div>
      <FieldError msg={error ?? ""} />
    </div>
  );
}

const TRUST = [
  { label: "Complimentary Discovery Call", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label: "Guaranteed Response Within 24 Hours", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label: "No Obligation to Hire Us", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
];

export function Contact() {
  const [form, setForm] = useState<Record<FormKey, string>>({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Errors>({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [hov, setHov] = useState(false);
  const hpRef = useRef<HTMLInputElement>(null);
  const set = (k: FormKey) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const [utms, setUtms] = useState({ utm_source: "", utm_medium: "", utm_campaign: "", utm_term: "", utm_content: "" });
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setUtms({
      utm_source: p.get("utm_source") ?? "",
      utm_medium: p.get("utm_medium") ?? "",
      utm_campaign: p.get("utm_campaign") ?? "",
      utm_term: p.get("utm_term") ?? "",
      utm_content: p.get("utm_content") ?? "",
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(form);
    if (hasErrors(errs)) { setErrors(errs); return; }

    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          _hp: hpRef.current?.value ?? "",
          source: "homepage-contact",
          referrer: document.referrer,
          ...utms,
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        if (d.field && d.error) {
          setErrors((prev) => ({ ...prev, [d.field as FormKey]: d.error }));
          setStatus("idle");
          return;
        }
        throw new Error(d.error ?? "Something went wrong. Please try again.");
      }
      setStatus("sent");
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err?.message ?? "Something went wrong. Please try again.");
    }
  };

  return (
    <section style={{ background: "#080808", position: "relative", overflow: "hidden" }}>

      {/* ── DARK ORANGE TOP BAND ─────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          background: "linear-gradient(145deg, #2d0f05 0%, #5c1d0a 30%, #7c2d12 65%, #9a3412 100%)",
          padding: "clamp(40px,9vw,110px) clamp(20px,7vw,80px) clamp(64px,14vw,160px)",
          overflow: "hidden",
        }}
      >
        <div aria-hidden style={{ position: "absolute", top: -100, right: -100, width: 420, height: 420, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.07)", pointerEvents: "none" }} />
        <div aria-hidden style={{ position: "absolute", top: -40, right: -40, width: 240, height: 240, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.05)", pointerEvents: "none" }} />
        <div aria-hidden style={{ position: "absolute", bottom: -60, left: -60, width: 280, height: 280, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.04)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1260, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            className="font-body uppercase"
            style={{ fontSize: 9, letterSpacing: "0.38em", color: "rgba(255,255,255,0.45)", marginBottom: 20 }}
          >
            Get in touch
          </motion.p>
          {["Let's build", "something great."].map((line, i) => (
            <motion.div
              key={line}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.1 }}
            >
              <h2
                className="font-heading font-black leading-none tracking-tight"
                style={{ fontSize: "clamp(2.8rem,6.5vw,7.5rem)", color: "#fff", wordSpacing: "0.12em" }}
              >
                {line}
              </h2>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── FORM CARD — straddles the transition ─────────────────── */}
      <div
        className="mx-auto relative z-10 -mt-10 lg:-mt-24"
        style={{
          maxWidth: 1260,
          padding: "0 clamp(20px,7vw,80px)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{
            background: "#111010",
            borderRadius: 20,
            border: "1px solid rgba(249,115,22,0.16)",
            boxShadow: "0 -6px 48px rgba(249,115,22,0.1), 0 40px 100px rgba(0,0,0,0.75)",
            overflow: "hidden",
          }}
        >
          {/* Thin orange line at very top of card */}
          <div style={{ height: 2, background: "linear-gradient(to right, rgba(249,115,22,0.6), rgba(249,115,22,0.15), rgba(249,115,22,0))" }} />

          <div className="flex flex-col lg:flex-row">

            {/* ── Left panel ─────────────────── */}
            <div
              className="hidden lg:flex w-full lg:w-[38%]"
              style={{
                background: "linear-gradient(160deg, rgba(249,115,22,0.06) 0%, rgba(14,13,13,0) 100%)",
                borderRight: "1px solid rgba(249,115,22,0.08)",
                padding: "clamp(36px,4.5vw,56px) clamp(28px,3.5vw,48px)",
                flexDirection: "column",
                gap: 28,
                alignSelf: "flex-start",
              }}
            >
              <div>
                <p className="font-body uppercase" style={{ fontSize: 9, letterSpacing: "0.32em", color: "rgba(249,115,22,0.65)", marginBottom: 14 }}>
                  Start a project
                </p>
                <h3
                  className="font-heading font-black leading-[1.12]"
                  style={{ fontSize: "clamp(1.5rem,2.6vw,2.4rem)", color: "#fff", marginBottom: 16 }}
                >
                  Ready to grow<br />your business?
                </h3>
                <p className="font-body" style={{ fontSize: 13.5, color: "rgba(255,255,255,0.38)", lineHeight: 1.78 }}>
                  Tell us a bit about your project and we'll get back to you with a custom proposal tailored to your goals, not a generic package.
                </p>
              </div>

              {/* Divider */}
              <div style={{ height: 1, background: "rgba(255,255,255,0.06)" }} />

              {/* Trust items */}
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {TRUST.map(({ label, icon }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 10,
                        background: "rgba(249,115,22,0.08)",
                        border: "1px solid rgba(249,115,22,0.18)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                        <path d={icon} />
                      </svg>
                    </div>
                    <span className="font-body" style={{ fontSize: 13.5, color: "rgba(255,255,255,0.5)", lineHeight: 1.4 }}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>

            </div>

            {/* ── Right panel — form ─────────── */}
            <div
              className="w-full lg:w-[62%]"
              style={{ padding: "clamp(36px,4.5vw,56px) clamp(28px,3.5vw,48px)" }}
            >
              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 360, textAlign: "center", padding: "20px 0" }}
                  >
                    {/* Icon + pulse rings */}
                    <motion.div
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
                      style={{ position: "relative", marginBottom: 32 }}
                    >
                      {/* Outer pulse ring */}
                      <motion.div
                        animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", delay: 0.3 }}
                        style={{ position: "absolute", inset: -10, borderRadius: "50%", border: "1.5px solid rgba(34,197,94,0.4)", pointerEvents: "none" }}
                      />
                      {/* Inner pulse ring */}
                      <motion.div
                        animate={{ scale: [1, 1.3], opacity: [0.6, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
                        style={{ position: "absolute", inset: -4, borderRadius: "50%", border: "1px solid rgba(34,197,94,0.3)", pointerEvents: "none" }}
                      />
                      {/* Icon box */}
                      <div
                        style={{
                          width: 76, height: 76, borderRadius: "50%",
                          background: "linear-gradient(145deg, rgba(34,197,94,0.18) 0%, rgba(34,197,94,0.08) 100%)",
                          border: "1.5px solid rgba(34,197,94,0.4)",
                          boxShadow: "0 0 40px rgba(34,197,94,0.2), inset 0 1px 0 rgba(255,255,255,0.08)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                      >
                        <svg width={32} height={32} viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
                          <motion.path
                            d="M20 6 9 17 4 12"
                            stroke="#22c55e"
                            strokeWidth={2.2}
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
                          />
                        </svg>
                      </div>
                    </motion.div>

                    {/* Heading */}
                    <div style={{ overflow: "hidden", marginBottom: 12 }}>
                      <motion.h3
                        className="font-heading font-black"
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
                        style={{ fontSize: "clamp(1.7rem,2.8vw,2.4rem)", color: "#fff" }}
                      >
                        Message sent!
                      </motion.h3>
                    </div>

                    {/* Subtext */}
                    <motion.p
                      className="font-body"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.42, ease: EASE }}
                      style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.75, maxWidth: 320 }}
                    >
                      We&apos;ll get back to you within 24 hours with a custom proposal.
                    </motion.p>

                    {/* Floating dots */}
                    {[
                      { top: "10%", left: "15%", size: 5, delay: 0.5 },
                      { top: "20%", right: "18%", size: 4, delay: 0.65 },
                      { bottom: "18%", left: "20%", size: 3, delay: 0.8 },
                      { bottom: "12%", right: "14%", size: 5, delay: 0.55 },
                    ].map((dot, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.4, delay: dot.delay, ease: [0.34, 1.56, 0.64, 1] }}
                        style={{
                          position: "absolute",
                          width: dot.size, height: dot.size,
                          borderRadius: "50%",
                          background: "#f97316",
                          opacity: 0.35,
                          ...dot,
                        }}
                      />
                    ))}
                  </motion.div>
                ) : status === "error" ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 360, textAlign: "center", padding: "20px 0" }}
                  >
                    {/* Icon */}
                    <motion.div
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
                      style={{ position: "relative", marginBottom: 32 }}
                    >
                      <div
                        style={{
                          width: 76, height: 76, borderRadius: "50%",
                          background: "linear-gradient(145deg, rgba(239,68,68,0.18) 0%, rgba(239,68,68,0.08) 100%)",
                          border: "1.5px solid rgba(239,68,68,0.4)",
                          boxShadow: "0 0 40px rgba(239,68,68,0.2), inset 0 1px 0 rgba(255,255,255,0.08)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                      >
                        <svg width={32} height={32} viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
                          <motion.path
                            d="M7 7l10 10M17 7L7 17"
                            stroke="#ef4444"
                            strokeWidth={2.2}
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
                          />
                        </svg>
                      </div>
                    </motion.div>

                    {/* Heading */}
                    <div style={{ overflow: "hidden", marginBottom: 12 }}>
                      <motion.h3
                        className="font-heading font-black"
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
                        style={{ fontSize: "clamp(1.7rem,2.8vw,2.4rem)", color: "#fff" }}
                      >
                        Message not sent
                      </motion.h3>
                    </div>

                    {/* Subtext */}
                    <motion.p
                      className="font-body"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.42, ease: EASE }}
                      style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.75, maxWidth: 320, marginBottom: 28 }}
                    >
                      {errorMsg || "Something went wrong. Please try again."}
                    </motion.p>

                    <motion.button
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.55 }}
                      onClick={() => setStatus("idle")}
                      style={{
                        padding: "11px 32px", borderRadius: 999,
                        background: "linear-gradient(135deg,#ff8c38,#e05c00)",
                        border: "none", color: "#fff", fontFamily: "var(--font-body)",
                        fontSize: 13.5, fontWeight: 700, cursor: "pointer",
                        boxShadow: "0 8px 24px rgba(249,115,22,0.25)",
                      }}
                    >
                      Try again
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    style={{ display: "flex", flexDirection: "column", gap: 20 }}
                  >
                    {/* Honeypot — off-screen, bots fill it, humans don't */}
                    <div style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }} aria-hidden="true">
                      <input ref={hpRef} type="text" name="_hp" tabIndex={-1} autoComplete="off" />
                    </div>

                    {/* Name + Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 16 }}>
                      <Field label="Your name" placeholder="e.g. Raj Sharma" value={form.name} onChange={set("name")} iconPath={ICONS.user} error={errors.name} />
                      <Field label="Email address" type="email" placeholder="you@company.com" value={form.email} onChange={set("email")} iconPath={ICONS.mail} error={errors.email} />
                    </div>

                    {/* Phone */}
                    <Field label="Phone number" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={set("phone")} iconPath={ICONS.phone} error={errors.phone} />

                    {/* Message */}
                    <Field label="Tell us about your project" placeholder="What are you looking to build or improve? Share as much or as little as you like." value={form.message} onChange={set("message")} textarea iconPath={ICONS.msg} error={errors.message} />

                    {/* Submit */}
                    {/* Beam-border button — same style as Navbar "Let's Talk" */}
                    <div style={{ marginTop: 6 }}>
                      <motion.div
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        style={{ display: "inline-flex", position: "relative", padding: "1.5px", borderRadius: 999, background: "rgba(255,255,255,0.14)", overflow: "hidden", opacity: status === "sending" ? 0.75 : 1 }}
                      >
                        {/* Rotating beam */}
                        <motion.div
                          style={{
                            position: "absolute",
                            inset: "-120%",
                            background: "conic-gradient(from 0deg, transparent 0deg, transparent 312deg, rgba(255,255,255,0.88) 356deg, transparent 360deg)",
                          }}
                          animate={{ rotate: 360 }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        />
                        <button
                          type="submit"
                          onMouseEnter={() => setHov(true)}
                          onMouseLeave={() => setHov(false)}
                          disabled={status === "sending"}
                          style={{
                            position: "relative",
                            zIndex: 1,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "10px 24px",
                            borderRadius: 999,
                            background: "linear-gradient(135deg, #ff8c38 0%, #e05c00 100%)",
                            border: "none",
                            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)",
                            cursor: "pointer",
                          }}
                        >
                          {status === "sending" ? (
                            <>
                              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" style={{ animation: "spin 0.85s linear infinite" }}>
                                <path d="M12 2a10 10 0 0 1 10 10" />
                              </svg>
                              <span className="font-body font-bold" style={{ fontSize: 14, color: "#fff", letterSpacing: "0.02em" }}>
                                Sending…
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="font-body font-bold" style={{ fontSize: 14, color: "#fff", letterSpacing: "0.02em" }}>
                                Send Message
                              </span>
                              <motion.span
                                animate={{ x: hov ? 4 : 0 }}
                                transition={{ duration: 0.2, ease: EASE }}
                              >
                                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                                  <line x1="5" y1="12" x2="19" y2="12" />
                                  <polyline points="12 5 19 12 12 19" />
                                </svg>
                              </motion.span>
                            </>
                          )}
                        </button>
                      </motion.div>
                    </div>

                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom spacing */}
      <div style={{ height: "clamp(64px,8vw,100px)" }} />
    </section>
  );
}
