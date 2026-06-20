"use client";
import { EyeCloseIcon, EyeIcon } from "@/src/admin/icons";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function SignInForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Login failed"); return; }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      width: "100%",
      maxWidth: 420,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(249,115,22,0.18)",
      borderRadius: 20,
      padding: "clamp(32px,5vw,48px) clamp(24px,5vw,40px)",
      backdropFilter: "blur(12px)",
      boxShadow: "0 24px 64px rgba(0,0,0,0.4), 0 0 0 1px rgba(249,115,22,0.06) inset",
    }}>
      {/* Logo mark */}
      <div style={{ marginBottom: 32 }}>
        
        <p style={{ fontSize: 10, letterSpacing: "0.22em", color: "rgba(249,115,22,0.7)", textTransform: "uppercase", fontFamily: "var(--font-body,Satoshi,sans-serif)", marginBottom: 8 }}>
          MK Digital
        </p>
        <h1 style={{ fontSize: "clamp(1.5rem,4vw,1.9rem)", fontWeight: 700, color: "#fff", fontFamily: "var(--font-heading,ClashDisplay,sans-serif)", lineHeight: 1.1, marginBottom: 8 }}>
          Admin Access
        </h1>
        <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.38)", fontFamily: "var(--font-body,Satoshi,sans-serif)", lineHeight: 1.6 }}>
          Authorised personnel only.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {/* Email */}
        <div>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-body,Satoshi,sans-serif)", marginBottom: 8 }}>
            Email
          </label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.22)", pointerEvents: "none" }}>
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </span>
            <input
              type="email"
              autoComplete="email"
              placeholder="admin@mkdigital.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%", boxSizing: "border-box",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(249,115,22,0.22)",
                borderRadius: 10, padding: "12px 14px 12px 38px",
                fontSize: 14, color: "#fff",
                fontFamily: "var(--font-body,Satoshi,sans-serif)",
                outline: "none", transition: "border-color 0.2s, box-shadow 0.2s",
              }}
              onFocus={(e) => { e.target.style.borderColor = "rgba(249,115,22,0.7)"; e.target.style.boxShadow = "0 0 0 3px rgba(249,115,22,0.12)"; }}
              onBlur={(e)  => { e.target.style.borderColor = "rgba(249,115,22,0.22)"; e.target.style.boxShadow = "none"; }}
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-body,Satoshi,sans-serif)", marginBottom: 8 }}>
            Password
          </label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.22)", pointerEvents: "none" }}>
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
            </span>
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%", boxSizing: "border-box",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(249,115,22,0.22)",
                borderRadius: 10, padding: "12px 40px 12px 38px",
                fontSize: 14, color: "#fff",
                fontFamily: "var(--font-body,Satoshi,sans-serif)",
                outline: "none", transition: "border-color 0.2s, box-shadow 0.2s",
              }}
              onFocus={(e) => { e.target.style.borderColor = "rgba(249,115,22,0.7)"; e.target.style.boxShadow = "0 0 0 3px rgba(249,115,22,0.12)"; }}
              onBlur={(e)  => { e.target.style.borderColor = "rgba(249,115,22,0.22)"; e.target.style.boxShadow = "none"; }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(v => !v)}
              style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", padding: 4, color: "rgba(255,255,255,0.3)", lineHeight: 0 }}
            >
              {showPassword ? <EyeIcon /> : <EyeCloseIcon />}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <p style={{ fontSize: 13, color: "#f87171", fontFamily: "var(--font-body,Satoshi,sans-serif)", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, padding: "10px 14px" }}>
            {error}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%", padding: "13px 24px",
            background: loading ? "rgba(249,115,22,0.5)" : "linear-gradient(135deg,#f97316,#ea580c)",
            border: "none", borderRadius: 10,
            color: "#fff", fontSize: 14.5, fontWeight: 700,
            fontFamily: "var(--font-body,Satoshi,sans-serif)",
            letterSpacing: "0.02em",
            boxShadow: loading ? "none" : "0 8px 20px rgba(249,115,22,0.3)",
            transition: "opacity 0.2s, box-shadow 0.2s",
            marginTop: 4,
          }}
        >
          {loading ? "Signing in…" : "Sign In →"}
        </button>
      </form>
    </div>
  );
}
