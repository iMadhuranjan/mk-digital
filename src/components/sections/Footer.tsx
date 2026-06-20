"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const SERVICES = [
  "Web Design & Development",
  "E-commerce Solutions",
  "SEO & Digital Marketing",
  "AI Powered Solutions",
  "Digital Marketing",
];

const ICON_EMAIL   = "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z";
const ICON_PHONE   = "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z";
const ICON_ADDRESS = "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z";

const SOCIAL_PATHS: Record<string, string> = {
  instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  linkedin:  "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z",
  whatsapp:  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z",
  facebook:  "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
  twitter:   "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  youtube:   "M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z",
};

const TICKER = ["Web Design", "Shopify", "SEO", "Branding", "AI Solutions", "Digital Marketing", "UX Design", "Growth Strategy"];

function normalizeUrl(url: string): string {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `https://${url}`;
}

function SocialBtn({ label, path, href }: { label: string; path: string; href: string }) {
  const [hov, setHov] = useState(false);
  if (!href) return null;
  return (
    <motion.a
      href={normalizeUrl(href)} target="_blank" rel="noopener noreferrer" aria-label={label}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      whileTap={{ scale: 0.9 }}
      style={{
        width: 40, height: 40, borderRadius: 10,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: hov ? "rgba(249,115,22,0.14)" : "rgba(255,255,255,0.05)",
        border: `1px solid ${hov ? "rgba(249,115,22,0.45)" : "rgba(255,255,255,0.08)"}`,
        transition: "all 0.2s ease",
        transform: hov ? "translateY(-3px)" : "translateY(0)",
      }}
    >
      <svg width={15} height={15} viewBox="0 0 24 24" fill={hov ? "#f97316" : "rgba(255,255,255,0.45)"} style={{ transition: "fill 0.2s ease" }}>
        <path d={path} />
      </svg>
    </motion.a>
  );
}

function LinkItem({ label, href, small }: { label: string; href: string; small?: boolean }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontSize: small ? 13 : 15,
        fontFamily: "var(--font-body)",
        color: hov ? "#f97316" : "rgba(255,255,255,0.62)",
        transition: "color 0.18s ease",
        display: "flex", alignItems: "center", gap: 7,
        paddingBlock: 4,
      }}
    >
      {hov && (
        <motion.span
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 14, opacity: 1 }}
          style={{ height: 1.5, background: "#f97316", display: "inline-block", flexShrink: 0, borderRadius: 2 }}
        />
      )}
      {label}
    </a>
  );
}

interface FooterSettings {
  phone?: string; email?: string; address?: string;
  whatsapp?: string; instagram?: string; linkedin?: string;
  facebook?: string; twitter?: string; youtube?: string;
}

export function Footer({
  phone = "", email = "", address = "",
  whatsapp = "", instagram = "", linkedin = "",
  facebook = "", twitter = "", youtube = "",
}: FooterSettings = {}) {
  // Always show 3 contact rows; fall back to placeholder text so footer never looks empty
  const contactItems: { icon: string; text: string; href: string }[] = [
    { icon: ICON_EMAIL,   text: email   || "hello@mkdigital.in",        href: email   ? `mailto:${email}`                       : "" },
    { icon: ICON_PHONE,   text: phone   || "+91 98765 43210",            href: phone   ? `tel:${phone.replace(/\s/g,"")}`        : "" },
    { icon: ICON_ADDRESS, text: address || "India · Available worldwide", href: "" },
  ];

  const socialItems = [
    { label: "Instagram", key: "instagram", href: instagram },
    { label: "LinkedIn",  key: "linkedin",  href: linkedin  },
    { label: "WhatsApp",  key: "whatsapp",  href: whatsapp  },
    { label: "Facebook",  key: "facebook",  href: facebook  },
    { label: "Twitter/X", key: "twitter",   href: twitter   },
    { label: "YouTube",   key: "youtube",   href: youtube   },
  ];
  return (
    <footer style={{ background: "#050505", position: "relative", overflow: "hidden" }}>

      {/* Top gradient line */}
      <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(249,115,22,0.6) 20%, rgba(249,115,22,0.6) 80%, transparent)" }} />

      {/* ── Ticker band ──────────────────────────────────── */}
      <div style={{ overflow: "hidden", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "14px 0" }}>
        <div style={{ display: "flex", width: "max-content", animation: "marquee 24s linear infinite" }}>
          {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((item, i) => (
            <span
              key={i}
              className="font-heading font-black"
              style={{
                fontSize: 11,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: i % 2 === 0 ? "rgba(255,255,255,0.16)" : "rgba(249,115,22,0.4)",
                paddingInline: 28,
                flexShrink: 0,
              }}
            >
              {item}{i % 2 === 0 ? " ·" : " ✦"}
            </span>
          ))}
        </div>
      </div>

      {/* ── SINGLE ROW: logo left, services+contact right ── */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="flex flex-col lg:flex-row lg:items-center"
        style={{
          padding: "clamp(32px,4vw,52px) clamp(28px,8vw,120px)",
          gap: "clamp(40px,5vw,80px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          position: "relative",
        }}
      >
        {/* Glow */}
        <div aria-hidden style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", width: 400, height: 300, background: "radial-gradient(ellipse at left, rgba(249,115,22,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

        {/* LEFT — Logo + tagline + desc + stats + socials */}
        <div style={{ position: "relative", zIndex: 1, flexShrink: 0, maxWidth: 400 }}>
          <a href="/" style={{ display: "block", textDecoration: "none", marginBottom: 16 }}>
            <span className="font-heading font-black tracking-tight" style={{ fontSize: "clamp(2.6rem,6vw,7rem)", color: "#f97316", lineHeight: 1 }}>MK</span>
            <span className="font-heading font-black tracking-tight" style={{ fontSize: "clamp(2.6rem,6vw,7rem)", color: "#fff", lineHeight: 1 }}>Digital</span>
          </a>
          <p className="font-body" style={{ fontSize: 15, color: "rgba(255,255,255,0.7)", lineHeight: 1.8, marginBottom: 28 }}>
            We design and build digital experiences that help businesses scale from stunning websites to AI-powered solutions, all under one roof.
          </p>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {socialItems.map((s) => (
              <SocialBtn key={s.label} label={s.label} path={SOCIAL_PATHS[s.key] ?? ""} href={s.href} />
            ))}
          </div>
        </div>

        {/* Divider — desktop only */}
        <div className="hidden lg:block" style={{ width: 1, alignSelf: "stretch", background: "rgba(255,255,255,0.05)", flexShrink: 0 }} />

        {/* RIGHT — Services + Contact */}
        <div style={{ display: "flex", gap: "clamp(48px,7vw,120px)", flexWrap: "wrap", flex: 1, position: "relative", zIndex: 1, alignItems: "flex-start" }}>

          {/* Services */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 22 }}>
              <span style={{ width: 22, height: 2, background: "#f97316", borderRadius: 2, display: "inline-block" }} />
              <p className="font-body" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "#f97316", fontWeight: 700, margin: 0 }}>
                Services
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {SERVICES.map((s) => <LinkItem key={s} label={s} href="#services" />)}
            </div>
          </div>

          {/* Thin separator */}
          <div className="hidden sm:block" style={{ width: 1, alignSelf: "stretch", background: "rgba(255,255,255,0.06)", flexShrink: 0 }} />

          {/* Contact */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 22 }}>
              <span style={{ width: 22, height: 2, background: "#f97316", borderRadius: 2, display: "inline-block" }} />
              <p className="font-body" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "#f97316", fontWeight: 700, margin: 0 }}>
                Contact
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {contactItems.map(({ icon, text, href }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                    background: "rgba(249,115,22,0.07)",
                    border: "1px solid rgba(249,115,22,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
                      <path d={icon} />
                    </svg>
                  </div>
                  {href ? (
                    <a href={href} className="font-body" style={{ fontSize: 14.5, color: "rgba(255,255,255,0.65)", lineHeight: 1.4, textDecoration: "none" }}>{text}</a>
                  ) : (
                    <span className="font-body" style={{ fontSize: 14.5, color: "rgba(255,255,255,0.65)", lineHeight: 1.4 }}>{text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Bottom bar ─────────────────────────────────── */}
      <div
        className="relative z-1 flex flex-col items-center gap-2 text-center md:flex-row md:justify-between md:text-left"
        style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "20px clamp(28px,8vw,120px)" }}
      >
        <p className="font-body" style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
          © {new Date().getFullYear()} MK Digital. All rights reserved.
        </p>
        <p className="font-body" style={{ fontSize: 12, color: "rgba(255,255,255,0.68)" }}>
          Designed &amp; built by <span style={{ color: "rgba(249,115,22,0.55)" }}>MK Digital</span>
        </p>
      </div>

      {/* ── Giant ghost watermark ─────────────────────── */}
      <div
        aria-hidden
        className="font-heading font-black select-none pointer-events-none"
        style={{
          position: "absolute",
          bottom: -16,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "clamp(72px,14vw,200px)",
          letterSpacing: "-0.03em",
          whiteSpace: "nowrap",
          WebkitTextStroke: "1px rgba(255,255,255,0.045)",
          color: "transparent",
          userSelect: "none",
          zIndex: 0,
          lineHeight: 1,
        }}
      >
        MKDIGITAL
      </div>
    </footer>
  );
}
