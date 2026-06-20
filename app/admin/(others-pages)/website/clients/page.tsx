"use client";
import { DataTable, Column, RowAction } from "@/src/admin/components/ui/table/DataTable";
import { IClientLogo } from "@/src/admin/models/ClientLogo";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";

type Row = IClientLogo & { _id: string };

export default function ClientsPage() {
  const router = useRouter();
  const [data, setData]       = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/admin/clients")
      .then((r) => r.json())
      .then((d) => setData(d.clients ?? []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async (row: Row) => {
    if (!confirm(`Remove "${row.name}" from the ticker?`)) return;
    await fetch(`/api/admin/clients/${row._id}`, { method: "DELETE" });
    load();
  };

  const columns: Column<Row>[] = [
    {
      key: "logo",
      label: "Logo",
      skeleton: "avatar",
      render: (row) => (
        <div className="h-10 w-20 rounded-lg flex items-center justify-center" style={{ background: "#111" }}>
          {row.logo ? (
            <img src={row.logo} alt={row.name}
              style={{ height: Math.min(row.logo_height ?? 70, 36), width: "auto", maxWidth: 72,
                objectFit: "contain", filter: "grayscale(1) brightness(0) invert(1)", opacity: 0.7 }} />
          ) : (
            <span className="text-xs text-white/20">—</span>
          )}
        </div>
      ),
    },
    {
      key: "name",
      label: "Client",
      render: (row) => <span className="font-medium text-gray-800">{row.name}</span>,
    },
    {
      key: "logo_height",
      label: "Height",
      render: (row) => <span className="font-mono text-xs text-gray-400">{row.logo_height ?? 70}px</span>,
    },
    {
      key: "sort_order",
      label: "Order",
      render: (row) => <span className="font-mono text-xs text-gray-400">{row.sort_order}</span>,
    },
    {
      key: "is_active",
      label: "Status",
      skeleton: "badge",
      render: (row) => (
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
          row.is_active ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-500"
        }`}>
          {row.is_active ? "Active" : "Inactive"}
        </span>
      ),
    },
  ];

  const actions: RowAction<Row>[] = [
    {
      label: "Edit",
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
      onClick: (row) => router.push(`/admin/website/clients/${row._id}/edit`),
    },
    {
      label: "Delete",
      danger: true,
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>,
      onClick: handleDelete,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Client Logos</h1>
          <p className="text-sm text-gray-400 mt-0.5">{data.length} clients in the ticker</p>
        </div>
        <Link href="/admin/website/clients/create"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Client
        </Link>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white shadow-theme-xs overflow-hidden">
        <DataTable columns={columns} data={data} actions={actions} loading={loading}
          emptyMessage="No clients yet. Add your first one." />
      </div>
    </div>
  );
}
