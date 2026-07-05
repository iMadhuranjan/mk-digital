"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

interface Enquiry {
  _id: string;
  name: string; email: string; phone: string; message: string;
  selected_plan: string; service_name: string;
  source: string; referrer: string;
  utm_source: string; utm_medium: string; utm_campaign: string;
  utm_term: string; utm_content: string;
  ip_address: string; user_agent: string;
  is_read: boolean; createdAt: string;
}

interface ChatLogMessage { role: "user" | "bot"; text: string; }
interface ChatLog { messages: ChatLogMessage[]; createdAt: string; }

function Row({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex gap-3 py-2.5 border-b border-gray-50 last:border-0">
      <span className="w-36 shrink-0 text-xs font-semibold text-gray-400 uppercase tracking-wide pt-0.5">{label}</span>
      <span className="text-sm text-gray-700 break-all">{value}</span>
    </div>
  );
}

export default function EnquiryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [enq, setEnq] = useState<Enquiry | null>(null);
  const [chatLog, setChatLog] = useState<ChatLog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/admin/enquiries/${id}`)
      .then((r) => r.json())
      .then((d) => {
        setEnq(d.enquiry);
        setChatLog(d.chatLog ?? null);
        // Mark as read automatically
        if (d.enquiry && !d.enquiry.is_read) {
          fetch(`/api/admin/enquiries/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ is_read: true }),
          });
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("Delete this enquiry?")) return;
    await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    router.push("/admin/enquiries");
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="h-7 w-7 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
    </div>
  );

  if (!enq) return (
    <div className="text-center py-16 text-gray-400">
      <p>Enquiry not found.</p>
      <Link href="/admin/enquiries" className="mt-3 inline-block text-sm text-brand-500 hover:underline">Back to list</Link>
    </div>
  );

  const hasUTM = enq.utm_source || enq.utm_medium || enq.utm_campaign || enq.utm_term || enq.utm_content;

  return (
    <div className="space-y-5">
      {/* Back */}
      <Link href="/admin/enquiries" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
        All Enquiries
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-lg font-bold">
            {enq.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{enq.name}</h1>
            <p className="text-sm text-gray-400">{enq.email}</p>
          </div>
        </div>
        <button onClick={handleDelete}
          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-100 transition-colors">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
          </svg>
          Delete
        </button>
      </div>

      {/* Contact info */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 space-y-0">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Contact Details</h2>
        <Row label="Name"    value={enq.name} />
        <Row label="Email"   value={enq.email} />
        <Row label="Phone"   value={enq.phone} />
        <Row label="Received" value={new Date(enq.createdAt).toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" })} />
      </div>

      {/* Service & Plan */}
      {(enq.service_name || enq.selected_plan) && (
        <div className="rounded-2xl border border-orange-200 bg-orange-50/40 p-5 space-y-0">
          <h2 className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-3">Service & Plan</h2>
          <Row label="Service"       value={enq.service_name} />
          <Row label="Selected Plan" value={enq.selected_plan} />
        </div>
      )}

      {/* Message */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Message</h2>
        {enq.message ? (
          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{enq.message}</p>
        ) : (
          <p className="text-sm text-gray-300 italic">No message provided.</p>
        )}
      </div>

      {/* Chat transcript — only present for leads captured via the chat widget */}
      {chatLog && chatLog.messages.length > 0 && (
        <div className="rounded-2xl border border-orange-200 bg-orange-50/30 p-5">
          <h2 className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-3">Chat Transcript</h2>
          <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
            {chatLog.messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-xl px-3.5 py-2 text-sm whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-brand-500 text-white rounded-br-sm"
                      : "bg-white border border-gray-200 text-gray-700 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Traffic source */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 space-y-0">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Traffic Source</h2>
        <Row label="Page / Source" value={enq.source} />
        <Row label="Referrer"      value={enq.referrer} />
        {hasUTM && <>
          <Row label="UTM Source"   value={enq.utm_source} />
          <Row label="UTM Medium"   value={enq.utm_medium} />
          <Row label="UTM Campaign" value={enq.utm_campaign} />
          <Row label="UTM Term"     value={enq.utm_term} />
          <Row label="UTM Content"  value={enq.utm_content} />
        </>}
        {!hasUTM && <p className="text-xs text-gray-300 italic py-1">No UTM parameters — likely organic or direct traffic.</p>}
      </div>

      {/* Technical */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 space-y-0">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Technical</h2>
        <Row label="IP Address" value={enq.ip_address} />
        <Row label="User Agent" value={enq.user_agent} />
      </div>
    </div>
  );
}
