"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const WA_LINK = "https://wa.me/91XXXXXXXXXX";

function LetsTalk() {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  }
  function onLeave() { x.set(0); y.set(0); }

  return (
    <motion.a
      ref={ref}
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      style={{ x: sx, y: sy, boxShadow: "0 0 18px rgba(249,115,22,0.35)" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ scale: 1.05, backgroundColor: "#ea580c" }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="font-body hidden md:inline-flex items-center px-6 py-2 rounded-full bg-[#f97316] text-black text-[13px] font-bold select-none shrink-0"
    >
      Let&apos;s Talk
    </motion.a>
  );
}

function Hamburger({ open, toggle }: { open: boolean; toggle: () => void }) {
  return (
    <button
      onClick={toggle}
      aria-label="Toggle menu"
      className="md:hidden w-7 h-7 flex flex-col items-center justify-center gap-1.5"
    >
      <motion.span
        animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="block w-5 h-px bg-[#f97316] origin-center"
      />
      <motion.span
        animate={open ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.18 }}
        className="block w-5 h-px bg-[#f97316]"
      />
      <motion.span
        animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="block w-5 h-px bg-[#f97316] origin-center"
      />
    </button>
  );
}

export function Navbar() {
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

  function scrollTo(href: string) {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      {/* Floating pill — mobile: inset-x-4, desktop: centered auto-width */}
      <div className="fixed top-5 left-4 right-4 z-50 md:top-6 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-fit md:max-w-[calc(100vw-3rem)]">
        <motion.nav
          initial={{ y: -56, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          style={{
            /* Glassmorphism */
            background: "rgba(12,12,12,0.55)",
            backdropFilter: "blur(32px) saturate(200%)",
            WebkitBackdropFilter: "blur(32px) saturate(200%)",
            border: scrolled
              ? "1px solid rgba(249,115,22,0.2)"
              : "1px solid rgba(255,255,255,0.1)",
            boxShadow: scrolled
              ? "0 0 0 1px rgba(249,115,22,0.06), 0 16px 48px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)"
              : "0 16px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
            borderRadius: "9999px",
          }}
          className="flex items-center gap-3 md:gap-10 whitespace-nowrap px-4 py-2.5 md:px-11 md:py-3"
        >
          {/* Logo */}
          <a
            href="/"
            className="shrink-0 select-none font-heading font-black tracking-tight text-[17px] md:text-[21px]"
          >
            <span className="text-[#f97316]">MK</span>
            <span className="text-white">Digital</span>
          </a>

          {/* Divider — desktop only */}
          <span className="hidden md:block w-px h-5 bg-white/10 shrink-0" />

          {/* Links — desktop only, with hover morphism */}
          <ul
            className="hidden md:flex items-center gap-1"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={() => setHovered(i)}
              >
                {/* Sliding pill highlight */}
                {hovered === i && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: "rgba(255,255,255,0.07)" }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <motion.li
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.06, duration: 0.35 }}
                >
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="relative z-10 font-body text-[14px] font-medium text-[#71717a] hover:text-white transition-colors duration-150 cursor-pointer px-4 py-1.5"
                  >
                    {link.label}
                  </button>
                </motion.li>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.52, duration: 0.38 }}
          >
            <LetsTalk />
          </motion.div>

          {/* Mobile hamburger */}
          <Hamburger open={mobileOpen} toggle={() => setMobileOpen(v => !v)} />
        </motion.nav>
      </div>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mob"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a]/96 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ delay: 0.08 + i * 0.07, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => scrollTo(link.href)}
                className="font-heading text-4xl font-black text-white/80 hover:text-[#f97316] transition-colors duration-200 cursor-pointer tracking-tight"
              >
                {link.label}
              </motion.button>
            ))}
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.08 + NAV_LINKS.length * 0.07, duration: 0.38 }}
              className="font-body mt-2 px-8 py-3 rounded-full bg-[#f97316] text-black font-semibold text-sm"
              onClick={() => setMobileOpen(false)}
            >
              Let&apos;s Talk
            </motion.a>
            <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#f97316]/5 to-transparent pointer-events-none" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
