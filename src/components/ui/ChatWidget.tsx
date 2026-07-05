"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

interface ChatMessage {
  id: string;
  role: "user" | "bot" | "form";
  text: string;
}

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "bot",
  text: "Hi 👋 I'm Cynthia from MK Digital. Ask me anything about our services, pricing, or process — or share your project details and I'll get our team to follow up.",
};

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

const FORM_ICONS = {
  user:  "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  phone: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
  mail:  "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
};

function FormField({
  icon, ...props
}: { icon: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <div
      style={{
        display: "flex", alignItems: "center", gap: 9,
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${focused ? "rgba(249,115,22,0.55)" : "rgba(255,255,255,0.09)"}`,
        borderRadius: 10,
        padding: "9px 12px",
        transition: "border-color 0.2s ease",
      }}
    >
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none"
        stroke={focused ? "#f97316" : "rgba(255,255,255,0.32)"}
        strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        style={{ flexShrink: 0, transition: "stroke 0.2s ease" }}
      >
        <path d={icon} />
      </svg>
      <input
        {...props}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="font-body"
        style={{ flex: 1, minWidth: 0, background: "transparent", border: "none", outline: "none", fontSize: 13, color: "#fff" }}
      />
    </div>
  );
}

function LeadForm({ onDone, transcript }: { onDone: () => void; transcript: ChatMessage[] }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    setError("");
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/chat/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone, email,
          transcript: transcript
            .filter((m) => m.role === "user" || m.role === "bot")
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error ?? "Something went wrong.");
      }
      onDone();
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      style={{
        alignSelf: "flex-start",
        maxWidth: "88%",
        width: "100%",
        borderRadius: "14px 14px 14px 3px",
        background: "linear-gradient(160deg, rgba(249,115,22,0.08) 0%, rgba(17,16,16,0) 55%), #17151480",
        border: "1px solid rgba(249,115,22,0.22)",
        overflow: "hidden",
      }}
    >
      {/* thin accent line */}
      <div style={{ height: 2, background: "linear-gradient(to right, rgba(249,115,22,0.7), rgba(249,115,22,0.1))" }} />

      <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: "13px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
            background: "rgba(249,115,22,0.14)", border: "1px solid rgba(249,115,22,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d={FORM_ICONS.user} />
            </svg>
          </div>
          <div>
            <p className="font-heading font-black" style={{ fontSize: 13, color: "#fff", lineHeight: 1.2 }}>Let's get you connected</p>
            <p className="font-body" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>Our team will reach out shortly</p>
          </div>
        </div>

        <FormField icon={FORM_ICONS.user} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
        <FormField icon={FORM_ICONS.phone} placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <FormField icon={FORM_ICONS.mail} placeholder="Email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} />

        {error && (
          <p className="font-body" style={{ fontSize: 11.5, color: "#f87171", display: "flex", alignItems: "center", gap: 5 }}>
            <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth={2.5} strokeLinecap="round" style={{ flexShrink: 0 }}>
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            {error}
          </p>
        )}

        <button
          onClick={submit}
          disabled={submitting}
          className="font-body font-bold"
          style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            padding: "9px 14px",
            borderRadius: 10,
            border: "none",
            background: submitting ? "rgba(255,255,255,0.08)" : "linear-gradient(135deg, #ff8c38, #e05c00)",
            color: "#fff",
            fontSize: 13,
            cursor: submitting ? "not-allowed" : "pointer",
            boxShadow: submitting ? "none" : "0 6px 18px rgba(249,115,22,0.2)",
          }}
        >
          {submitting ? (
            <>
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" style={{ animation: "spin 0.85s linear infinite" }}>
                <path d="M12 2a10 10 0 0 1 10 10" />
              </svg>
              Sending…
            </>
          ) : (
            <>
              Submit
              <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}

const STORAGE_KEY = "mk_chat_messages";
const INTERACTION_KEY = "mk_chat_interaction_id";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);
  const interactionIdRef = useRef("");

  // Restore the conversation (and Gemini interaction id) from this browser tab's session, if any.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: ChatMessage[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) setMessages(parsed);
      }
      interactionIdRef.current = sessionStorage.getItem(INTERACTION_KEY) ?? "";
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

  // Keep pinned to the bottom even when content grows after the fact (e.g. the
  // lead form's entrance animation finishes expanding a moment after it mounts).
  useEffect(() => {
    const content = contentRef.current;
    const scroller = scrollRef.current;
    if (!content || !scroller) return;
    const scrollToBottom = () => scroller.scrollTo({ top: scroller.scrollHeight, behavior: "smooth" });
    scrollToBottom();
    const ro = new ResizeObserver(scrollToBottom);
    ro.observe(content);
    return () => ro.disconnect();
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

  async function handleSend() {
    const text = input.trim();
    if (!text || typing) return;

    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", text }]);
    setInput("");
    setTyping(true);

    const botId = crypto.randomUUID();
    let started = false;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          interactionId: interactionIdRef.current || undefined,
        }),
      });

      if (!res.ok || !res.body) throw new Error("Chat request failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.trim()) continue;
          let evt: { type: string; id?: string; text?: string };
          try { evt = JSON.parse(line); } catch { continue; }

          if (evt.type === "id" && evt.id) {
            interactionIdRef.current = evt.id;
            try { sessionStorage.setItem(INTERACTION_KEY, evt.id); } catch {}
          } else if (evt.type === "text" && evt.text) {
            if (!started) {
              started = true;
              setTyping(false);
              setMessages((m) => [...m, { id: botId, role: "bot", text: evt.text ?? "" }]);
            } else {
              setMessages((m) => m.map((msg) => msg.id === botId ? { ...msg, text: msg.text + evt.text } : msg));
            }
          } else if (evt.type === "show_form") {
            setMessages((m) =>
              m.some((msg) => msg.role === "form")
                ? m
                : [...m, { id: crypto.randomUUID(), role: "form", text: "" }]
            );
          }
        }
      }
    } catch {
      setTyping(false);
      if (!started) {
        setMessages((m) => [...m, { id: botId, role: "bot", text: "Sorry, something went wrong — please try again in a moment." }]);
      }
    } finally {
      setTyping(false);
    }
  }

  function handleFormDone(formId: string) {
    setMessages((m) =>
      m.map((msg) =>
        msg.id === formId
          ? { ...msg, role: "bot" as const, text: "Thank you for reaching out! We'll contact you soon. 🎉" }
          : msg
      )
    );
    setTimeout(() => setOpen(false), 1800);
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
                  position: "relative",
                  width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
                  overflow: "hidden",
                  border: "1.5px solid rgba(249,115,22,0.4)",
                }}
              >
                <Image src="/images/contact.png" alt="Cynthia" fill sizes="40px" style={{ objectFit: "cover" }} />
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
              style={{ flex: 1, overflowY: "auto", padding: "16px" }}
            >
              <div ref={contentRef} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {messages.map((m) =>
                  m.role === "form"
                    ? <LeadForm key={m.id} transcript={messages} onDone={() => handleFormDone(m.id)} />
                    : <Bubble key={m.id} msg={m} />
                )}
                {typing && (
                  <div style={{ alignSelf: "flex-start", borderRadius: "14px 14px 14px 3px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", padding: "9px 13px" }}>
                    <TypingDots />
                  </div>
                )}
              </div>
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
