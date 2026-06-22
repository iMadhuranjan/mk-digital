"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import GlassSurface from "@/src/components/ui/GlassSurface";
function WhatsAppIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.113.549 4.1 1.508 5.83L.057 23.625a.75.75 0 0 0 .92.92l5.878-1.48A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.698 9.698 0 0 1-4.908-1.326l-.352-.21-3.638.916.944-3.553-.228-.365A9.706 9.706 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
    </svg>
  );
}

const NAV_LINKS = [
  { label: "About Us",     href: "#about",        page: false },
  { label: "Services",     href: "#services",     page: false },
  { label: "Work",         href: "/work",         page: true  },
  { label: "Process",      href: "#process",      page: false },
  { label: "Testimonials", href: "#testimonials", page: false },
  { label: "FAQ",          href: "#faq",          page: false },
];

/* ── BeamBorder (shared with Hero) ──────────────────────── */
function BeamBorder({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative inline-flex p-[1.5px] rounded-full overflow-hidden"
      style={{ background: "rgba(255,255,255,0.18)" }}
    >
      <motion.div
        className="absolute inset-[-120%]"
        style={{
          background: "conic-gradient(from 0deg, transparent 0deg, transparent 312deg, rgba(255,255,255,0.88) 356deg, transparent 360deg)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      {children}
    </div>
  );
}

/* ── Let's Talk CTA ──────────────────────────────────────── */
function LetsTalk({ href }: { href: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  function onMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  }
  function onLeave() { x.set(0); y.set(0); }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="hidden md:inline-flex shrink-0"
    >
      <BeamBorder>
        <motion.a
          href={href || "#contact"}
          target={href ? "_blank" : "_self"}
          rel="noopener noreferrer"
          whileHover={{ filter: "brightness(1.12)" }}
          transition={{ duration: 0.2 }}
          className="relative z-10 font-body inline-flex items-center gap-2 px-6 py-2 rounded-full text-white text-[13px] font-bold select-none cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #ff8c38 0%, #e05c00 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)",
          }}
        >
          <WhatsAppIcon size={14} />
          Let&apos;s Talk
        </motion.a>
      </BeamBorder>
    </motion.div>
  );
}

/* ── Hamburger ───────────────────────────────────────────── */
function Hamburger({ open, toggle }: { open: boolean; toggle: () => void }) {
  return (
    <button
      onClick={toggle}
      aria-label="Toggle menu"
      className="md:hidden ml-auto w-8 h-8 flex flex-col items-center justify-center gap-1.25 outline-none focus:outline-none"
    >
      <motion.span
        animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="block w-5 h-[1.5px] bg-[#f97316] origin-center rounded-full"
      />
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.18 }}
        className="block w-5 h-[1.5px] bg-[#f97316] rounded-full"
      />
      <motion.span
        animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="block w-5 h-[1.5px] bg-[#f97316] origin-center rounded-full"
      />
    </button>
  );
}

/* ── Navbar ──────────────────────────────────────────────── */
export function Navbar({ whatsapp = "" }: { whatsapp?: string }) {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  function handleNav(link: typeof NAV_LINKS[number]) {
    setMobileOpen(false);
    if (link.page) {
      router.push(link.href);
      return;
    }
    // If the section exists on this page, scroll to it; otherwise go home with hash
    if (document.querySelector(link.href)) {
      document.querySelector(link.href)!.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/" + link.href);
    }
  }

  return (
    <>
      {/* ── Floating pill ── */}
      <div className="fixed top-5 left-4 right-4 z-50 md:top-6 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-fit md:max-w-[calc(100vw-3rem)]">
        <motion.div
          initial={{ y: -56, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        >
          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={9999}
            backgroundOpacity={0.08}
            saturation={1.6}
            distortionScale={-180}
            redOffset={0}
            greenOffset={10}
            blueOffset={20}
            brightness={50}
            blur={11}
            opacity={0.93}
            displace={0.5}
            mixBlendMode="screen"
            className="glass-surface--nav"
            style={{
              border: scrolled ? "1px solid rgba(249,115,22,0.45)" : "1px solid rgba(255,255,255,0.13)",
              boxShadow: scrolled
                ? "0 0 0 1px rgba(249,115,22,0.08), 0 0 24px rgba(249,115,22,0.18), 0 16px 48px rgba(0,0,0,0.7)"
                : "0 16px 48px rgba(0,0,0,0.5)",
              transition: "border-color 0.35s ease, box-shadow 0.35s ease",
            }}
          >
            <div className="flex items-center gap-3 md:gap-8 whitespace-nowrap px-4 py-2.5 md:px-10 md:py-3 w-full">

              {/* Logo */}
              <a href="/" className="shrink-0 select-none font-heading font-black tracking-tight text-[19px] md:text-[23px]">
                <span className="text-[#f97316]">MK</span>
                <span className="text-white">Digital</span>
              </a>

              {/* Divider */}
              <span className="hidden md:block w-px h-5 bg-white/10 shrink-0" />

              {/* Desktop links with hover morphism */}
              <ul className="hidden md:flex items-center gap-0.5" onMouseLeave={() => setHovered(null)}>
                {NAV_LINKS.map((link, i) => (
                  <li key={link.label} className="relative" onMouseEnter={() => setHovered(i)}>
                    {hovered === i && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: "rgba(255,255,255,0.1)",
                          backdropFilter: "blur(12px) saturate(1.6)",
                          WebkitBackdropFilter: "blur(12px) saturate(1.6)",
                          border: "1px solid rgba(255,255,255,0.18)",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 4px 20px rgba(0,0,0,0.25)",
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.18 + i * 0.06, duration: 0.35 }}
                    >
                      <button
                        onClick={() => handleNav(link)}
                        className="relative z-10 font-body text-[15px] font-medium text-white/65 hover:text-white transition-colors duration-150 cursor-pointer px-3.5 py-1.5"
                      >
                        {link.label}
                      </button>
                    </motion.div>
                  </li>
                ))}
              </ul>

              {/* CTA with BeamBorder */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.52, duration: 0.38 }}
              >
                <LetsTalk href={whatsapp} />
              </motion.div>

              {/* Hamburger */}
              <Hamburger open={mobileOpen} toggle={() => setMobileOpen(v => !v)} />
            </div>
          </GlassSurface>
        </motion.div>
      </div>

      {/* ── Mobile fullscreen menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mob"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[9998] flex flex-col overflow-hidden"
            style={{ background: "rgba(6,6,6,0.97)", backdropFilter: "blur(24px)" }}
          >
            {/* Subtle orange glow top-left */}
            <div className="absolute top-0 left-0 w-64 h-64 pointer-events-none"
              style={{ background: "radial-gradient(circle at 0% 0%, rgba(249,115,22,0.09) 0%, transparent 65%)" }} />

            {/* Top bar — logo + always-visible close button */}
            <div className="flex items-center justify-between px-5 pt-5 pb-2 shrink-0">
              <span className="font-heading font-black tracking-tight text-[19px] select-none">
                <span className="text-[#f97316]">MK</span>
                <span className="text-white">Digital</span>
              </span>
              <motion.button
                onClick={() => setMobileOpen(false)}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                style={{ background: "#1a1a1a", border: "1px solid rgba(249,115,22,0.35)" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </motion.button>
            </div>

            {/* Nav items */}
            <div className="flex-1 flex flex-col justify-center px-7 gap-0">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ delay: 0.06 + i * 0.055, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleNav(link)}
                  className="group flex items-center gap-4 py-4 border-b cursor-pointer text-left w-full"
                  style={{ borderColor: "rgba(255,255,255,0.05)" }}
                >
                  <span className="font-body text-[10px] text-[#3a3a3a] w-5 shrink-0 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading font-black text-[1.9rem] leading-none tracking-tight text-white/60 group-hover:text-white transition-colors duration-200">
                    {link.label}
                  </span>
                  <span className="ml-auto text-[#f97316] opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-lg">
                    →
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="px-7 pb-10 pt-6 shrink-0">
              <motion.a
                href={whatsapp || "#contact"}
                target={whatsapp ? "_blank" : "_self"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.08 + NAV_LINKS.length * 0.055, duration: 0.38 }}
                onClick={() => setMobileOpen(false)}
                whileTap={{ scale: 0.97 }}
                className="font-body flex items-center justify-center gap-2.5 w-full py-4 rounded-full text-white font-bold text-[15px] tracking-wide"
                style={{
                  background: "linear-gradient(135deg, #ff8c38 0%, #e05c00 100%)",
                  boxShadow: "0 0 40px rgba(249,115,22,0.38), inset 0 1px 0 rgba(255,255,255,0.18)",
                }}
              >
                <WhatsAppIcon size={17} />
                Let&apos;s Talk
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
