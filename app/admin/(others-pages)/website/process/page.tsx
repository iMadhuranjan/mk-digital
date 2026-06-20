"use client";
import { DataTable, Column, RowAction } from "@/src/admin/components/ui/table/DataTable";
import { IProcessStep } from "@/src/admin/models/ProcessStep";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";

type Row = IProcessStep & { _id: string };

export default function ProcessPage() {
  const router = useRouter();
  const [data, setData]       = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/admin/process")
      .then((r) => r.json())
      .then((d) => setData(d.steps ?? []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async (row: Row) => {
    if (!confirm(`Delete step "${row.title}"?`)) return;
    await fetch(`/api/admin/process/${row._id}`, { method: "DELETE" });
    load();
  };

  const columns: Column<Row>[] = [
    {
      key: "img",
      label: "Icon",
      skeleton: "avatar",
      render: (row) =>
        row.img ? (
          <div className="relative h-9 w-9">
            <Image src={row.img} alt={row.title} fill className="object-contain" />
          </div>
        ) : (
          <div className="h-9 w-9 rounded bg-gray-100" />
        ),
    },
    {
      key: "sort_order",
      label: "#",
      render: (row) => (
        <span className="font-mono text-xs text-gray-400">
          {String(row.sort_order).padStart(2, "0")}
        </span>
      ),
    },
    {
      key: "title",
      label: "Title",
      render: (row) => <span className="font-medium text-gray-800">{row.title}</span>,
    },
    {
      key: "subtitle",
      label: "Subtitle",
      render: (row) => <span className="line-clamp-1 max-w-xs text-gray-400">{row.subtitle}</span>,
    },
    {
      key: "tags",
      label: "Tags",
      render: (row) => (
        <span className="text-gray-400 text-xs">
          {(row.tags ?? []).join(" · ")}
        </span>
      ),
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
      onClick: (row) => router.push(`/admin/website/process/${row._id}/edit`),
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
          <h1 className="text-xl font-bold text-gray-900">Process Steps</h1>
          <p className="text-sm text-gray-400 mt-0.5">{data.length} total steps</p>
        </div>
        <Link href="/admin/website/process/create"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Step
        </Link>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white shadow-theme-xs overflow-hidden">
        <DataTable columns={columns} data={data} actions={actions} loading={loading}
          emptyMessage="No process steps yet. Add your first one." />
      </div>
    </div>
  );
}
