"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
}

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "bot",
  text: "Hi 👋 I'm Cynthia from MK Digital. Ask me anything about our services, pricing, or process — or share your project details and I'll get our team to follow up.",
};

/** Placeholder reply — swap this for a real streamed API call later. */
function mockReply(userText: string): string {
  void userText;
  return "Thanks for sharing that! Let me look into it and get back to you shortly.";
}

function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 4, alignItems: "center", padding: "2px 2px" }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
          style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.6)" }}
        />
      ))}
    </div>
  );
}

function Bubble({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      style={{
        alignSelf: isUser ? "flex-end" : "flex-start",
        maxWidth: "82%",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <div
        className="font-body"
        style={{
          fontSize: 13.5,
          lineHeight: 1.55,
          padding: "9px 13px",
          borderRadius: isUser ? "14px 14px 3px 14px" : "14px 14px 14px 3px",
          background: isUser
            ? "linear-gradient(135deg, #ff8c38 0%, #e05c00 100%)"
            : "rgba(255,255,255,0.06)",
          border: isUser ? "none" : "1px solid rgba(255,255,255,0.08)",
          color: isUser ? "#fff" : "rgba(255,255,255,0.88)",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {msg.text}
      </div>
    </motion.div>
  );
}

const STORAGE_KEY = "mk_chat_messages";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);

  // Restore the conversation from this browser tab's session, if any.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: ChatMessage[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) setMessages(parsed);
      }
    } catch {}
    loadedRef.current = true;
  }, []);

  // Persist on every change, once the initial restore has run.
  useEffect(() => {
    if (!loadedRef.current) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {}
  }, [messages]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(e: PointerEvent) {
      const target = e.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (launcherRef.current?.contains(target)) return;
      setOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  function handleSend() {
    const text = input.trim();
    if (!text || typing) return;

    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", text }]);
    setInput("");
    setTyping(true);

    // Placeholder timing — replace with the real API call + streaming later.
    setTimeout(() => {
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "bot", text: mockReply(text) }]);
      setTyping(false);
    }, 900);
  }

  return (
    <>
      {/* Floating launcher button */}
      <div ref={launcherRef} className="fixed bottom-6 right-6 z-9999">
        <div
          className="relative inline-flex rounded-full overflow-hidden"
          style={{ padding: "2px", background: "rgba(249,115,22,0.25)" }}
        >
          <motion.div
            className="absolute inset-[-120%]"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, transparent 312deg, rgba(249,115,22,0.95) 356deg, transparent 360deg)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close chat" : "Open chat"}
            className="group relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#0a0a0a] transition-all duration-300 hover:bg-orange-500 hover:scale-110 cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.svg
                  key="close"
                  initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round"
                >
                  <line x1="6" y1="6" x2="18" y2="18" /><line x1="6" y1="18" x2="18" y2="6" />
                </motion.svg>
              ) : (
                <motion.svg
                  key="chat"
                  initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
                >
                  <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </motion.svg>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="fixed z-9999 flex flex-col overflow-hidden rounded-xl bottom-23 right-6"
            style={{
              width: "min(calc(100vw - 48px), 360px)",
              height: "min(calc(100dvh - 116px), 560px)",
              background: "#111010",
              border: "1px solid rgba(249,115,22,0.16)",
              boxShadow: "0 24px 70px rgba(0,0,0,0.6)",
            }}
          >

            {/* Header */}
            <div
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "14px 16px",
                background: "linear-gradient(135deg, rgba(249,115,22,0.14) 0%, rgba(17,16,16,0) 100%)",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
                  background: "linear-gradient(135deg, #ff8c38, #e05c00)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-heading)", fontWeight: 900, fontSize: 16, color: "#fff",
                }}
              >
                C
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p className="font-heading font-black" style={{ fontSize: 14, color: "#fff", lineHeight: 1.2 }}>
                  Cynthia
                </p>
                <p className="font-body" style={{ fontSize: 11.5, color: "rgba(255,255,255,0.4)", display: "flex", alignItems: "center", gap: 5, marginTop: 2 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
                  MK Digital · Online
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                style={{
                  width: 32, height: 32, borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", flexShrink: 0,
                }}
              >
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={2} strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              style={{
                flex: 1, overflowY: "auto",
                padding: "16px",
                display: "flex", flexDirection: "column", gap: 12,
              }}
            >
              {messages.map((m) => <Bubble key={m.id} msg={m} />)}
              {typing && (
                <div style={{ alignSelf: "flex-start", borderRadius: "14px 14px 14px 3px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", padding: "9px 13px" }}>
                  <TypingDots />
                </div>
              )}
            </div>

            {/* Input */}
            <div
              style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "12px 14px",
                borderTop: "1px solid rgba(255,255,255,0.06)",
                flexShrink: 0,
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder="Type a message…"
                className="font-body"
                style={{
                  flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 999, padding: "10px 16px", fontSize: 13.5, color: "#fff", outline: "none",
                }}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || typing}
                aria-label="Send message"
                style={{
                  width: 38, height: 38, borderRadius: "50%", flexShrink: 0, border: "none",
                  background: input.trim() && !typing ? "linear-gradient(135deg, #ff8c38, #e05c00)" : "rgba(255,255,255,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: input.trim() && !typing ? "pointer" : "not-allowed",
                  transition: "background 0.2s ease",
                }}
              >
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none"
                  stroke={input.trim() && !typing ? "#fff" : "rgba(255,255,255,0.3)"}
                  strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
