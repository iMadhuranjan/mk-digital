"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DataTable, Column, RowAction } from "@/src/admin/components/ui/table/DataTable";

interface Row {
  _id:          string;
  slug:         string;
  hero_heading: string;
  is_published: boolean;
  createdAt:    string;
}

export default function ServicePagesAdmin() {
  const router  = useRouter();
  const [data, setData]       = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/admin/service-pages")
      .then((r) => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async (row: Row) => {
    if (!confirm(`Delete "${row.hero_heading || row.slug}"? This can be recovered from the database.`)) return;
    await fetch(`/api/admin/service-pages/id/${row._id}`, { method: "DELETE" });
    load();
  };

  const columns: Column<Row>[] = [
    {
      key: "hero_heading",
      label: "Service Name",
      render: (row) => (
        <span className="font-semibold text-gray-800">
          {row.hero_heading || <span className="text-gray-300 font-normal italic">Untitled</span>}
        </span>
      ),
    },
    {
      key: "slug",
      label: "URL",
      render: (row) => (
        <span className="font-mono text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-lg">
          /services/{row.slug}
        </span>
      ),
    },
    {
      key: "createdAt",
      label: "Created",
      render: (row) => (
        <span className="text-gray-400 text-xs">
          {new Date(row.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        </span>
      ),
    },
    {
      key: "is_published",
      label: "Status",
      skeleton: "badge",
      render: (row) => (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
          row.is_published
            ? "bg-green-50 text-green-600 border-green-100"
            : "bg-gray-100 text-gray-400 border-gray-200"
        }`}>
          <span className={`h-1.5 w-1.5 rounded-full ${row.is_published ? "bg-green-500" : "bg-gray-300"}`} />
          {row.is_published ? "Published" : "Draft"}
        </span>
      ),
    },
  ];

  const actions: RowAction<Row>[] = [
    {
      label: "Edit",
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
      onClick: (row) => router.push(`/admin/service-pages/${row._id}/edit`),
    },
    {
      label: "View live",
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
      onClick: (row) => window.open(`/services/${row.slug}`, "_blank"),
    },
    {
      label: "Delete",
      danger: true,
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>,
      onClick: handleDelete,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Service Pages</h1>
          <p className="text-sm text-gray-400 mt-0.5">{data.length} total service pages</p>
        </div>
        <Link
          href="/admin/service-pages/create"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          New Service
        </Link>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white shadow-theme-xs overflow-hidden">
        <DataTable
          columns={columns}
          data={data}
          actions={actions}
          loading={loading}
          emptyMessage="No service pages yet. Click 'New Service' to create your first one."
        />
      </div>

      <p className="text-xs text-gray-300">Deleted pages are soft-deleted and never permanently removed from the database.</p>
    </div>
  );
}
