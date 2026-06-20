"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

interface Enquiry {
  _id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  selected_plan: string;
  service_name: string;
  source: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  ip_address: string;
  is_read: boolean;
  createdAt: string;
}

function UTMBadge({ value, label }: { value: string; label: string }) {
  if (!value) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-600">
      <span className="text-blue-400">{label}:</span>{value}
    </span>
  );
}

function SourceBadge({ source }: { source: string }) {
  const colors: Record<string, string> = {
    homepage: "bg-purple-50 text-purple-600",
    "homepage-contact": "bg-purple-50 text-purple-600",
    default: "bg-gray-100 text-gray-500",
  };
  const cls = colors[source] ?? colors.default;
  return (
    <span className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-semibold ${cls}`}>
      {source}
    </span>
  );
}

function ThreeDotMenu({ enq, onMarkRead, onDelete }: {
  enq: Enquiry;
  onMarkRead: (id: string, val: boolean) => void;
  onDelete: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, openUp: false });
  const btnRef  = useRef<HTMLButtonElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const t = e.target as Node;
      const insideBtn  = btnRef.current?.contains(t);
      const insideDrop = dropRef.current?.contains(t);
      if (!insideBtn && !insideDrop) setOpen(false);
    };
    const onScroll = () => setOpen(false);
    document.addEventListener("mousedown", handler);
    document.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("scroll", onScroll, true);
    };
  }, [open]);

  const handleOpen = () => {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      const openUp = window.innerHeight - rect.bottom < 180;
      setPos({
        top: openUp ? rect.top - 8 : rect.bottom + 4,
        left: rect.right - 176, // 176 = w-44
        openUp,
      });
    }
    setOpen((o) => !o);
  };

  return (
    <div className="relative">
      <button
        ref={btnRef}
        onClick={handleOpen}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition-colors outline-none"
      >
        <svg width="4" height="16" viewBox="0 0 4 16" fill="currentColor">
          <circle cx="2" cy="2" r="1.6" /><circle cx="2" cy="8" r="1.6" /><circle cx="2" cy="14" r="1.6" />
        </svg>
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            top: pos.openUp ? undefined : pos.top,
            bottom: pos.openUp ? window.innerHeight - pos.top : undefined,
            left: pos.left,
            zIndex: 9999,
          }}
          ref={dropRef}
          className="w-44 rounded-xl border border-gray-200 bg-white py-1 shadow-xl shadow-gray-300/40"
        >
          <Link
            href={`/admin/enquiries/${enq._id}`}
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
            </svg>
            View details
          </Link>
          <button
            onClick={() => { onMarkRead(enq._id, !enq.is_read); setOpen(false); }}
            className="flex w-full items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            {enq.is_read ? "Mark as unread" : "Mark as read"}
          </button>
          <div className="my-1 h-px bg-gray-100" />
          <button
            onClick={() => { onDelete(enq._id); setOpen(false); }}
            className="flex w-full items-center gap-2.5 px-3.5 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [total, setTotal]         = useState(0);
  const [page, setPage]           = useState(1);
  const [loading, setLoading]     = useState(true);
  const LIMIT = 20;

  const load = useCallback((p: number) => {
    setLoading(true);
    fetch(`/api/admin/enquiries?page=${p}&limit=${LIMIT}`)
      .then((r) => r.json())
      .then((d) => { setEnquiries(d.enquiries ?? []); setTotal(d.total ?? 0); })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(page); }, [load, page]);

  const markRead = async (id: string, is_read: boolean) => {
    await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_read }),
    });
    setEnquiries((prev) => prev.map((e) => e._id === id ? { ...e, is_read } : e));
  };

  const deleteOne = async (id: string) => {
    if (!confirm("Delete this enquiry?")) return;
    await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    setEnquiries((prev) => prev.filter((e) => e._id !== id));
    setTotal((t) => t - 1);
  };

  const totalPages = Math.ceil(total / LIMIT);
  const unread = enquiries.filter((e) => !e.is_read).length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            Enquiries
            {unread > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1.5 text-[10px] font-bold text-white">
                {unread}
              </span>
            )}
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">{total} total submissions</p>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="h-7 w-7 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
          </div>
        ) : enquiries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-3 opacity-40">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            <p className="text-sm">No enquiries yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Contact</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Message</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Source / UTM</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="px-4 py-3 w-12" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {enquiries.map((enq) => (
                  <tr key={enq._id} className={`hover:bg-gray-50/50 transition-colors ${!enq.is_read ? "bg-orange-50/30" : ""}`}>

                    {/* Contact — no icon, just text */}
                    <td className="px-4 py-3.5">
                      <p className={`text-sm text-gray-800 ${!enq.is_read ? "font-bold" : "font-semibold"}`}>{enq.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{enq.email}</p>
                      {enq.phone && <p className="text-xs text-gray-400">{enq.phone}</p>}
                    </td>

                    {/* Message */}
                    <td className="px-4 py-3.5 max-w-xs">
                      {(enq.service_name || enq.selected_plan) && (
                        <div className="flex flex-wrap gap-1 mb-1.5">
                          {enq.service_name && (
                            <span className="inline-flex rounded-md bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-orange-600">{enq.service_name}</span>
                          )}
                          {enq.selected_plan && (
                            <span className="inline-flex rounded-md bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">Plan: {enq.selected_plan}</span>
                          )}
                        </div>
                      )}
                      <p className="text-xs text-gray-600 line-clamp-2">{enq.message || <span className="text-gray-300 italic">No message</span>}</p>
                    </td>

                    {/* Source / UTM */}
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap gap-1">
                        <SourceBadge source={enq.source} />
                        <UTMBadge value={enq.utm_source}   label="src" />
                        <UTMBadge value={enq.utm_medium}   label="med" />
                        <UTMBadge value={enq.utm_campaign} label="cmp" />
                        {enq.ip_address && enq.ip_address !== "unknown" && (
                          <span className="inline-flex rounded-md bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500 font-mono">
                            {enq.ip_address}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Date */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <p className="text-xs text-gray-500">
                        {new Date(enq.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        {new Date(enq.createdAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </td>

                    {/* Read status */}
                    <td className="px-4 py-3.5">
                      {enq.is_read ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-500">
                          <span className="h-1.5 w-1.5 rounded-full bg-gray-400" /> Read
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-1 text-[11px] font-bold text-orange-600">
                          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> New
                        </span>
                      )}
                    </td>

                    {/* Three-dot actions */}
                    <td className="px-3 py-3.5">
                      <ThreeDotMenu enq={enq} onMarkRead={markRead} onDelete={deleteOne} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Page {page} of {totalPages}</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage((p) => p - 1)} disabled={page === 1}
              className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              Previous
            </button>
            <button onClick={() => setPage((p) => p + 1)} disabled={page === totalPages}
              className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
