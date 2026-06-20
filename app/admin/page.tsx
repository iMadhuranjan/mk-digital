"use client";

import React, { useEffect, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

/* ── Types ─────────────────────────────────────────── */
interface Stats {
  totalEnquiries: number;
  unreadEnquiries: number;
  todayEnquiries: number;
  liveProjects: number;
  totalProjects: number;
}
interface DayPoint { date: string; count: number; }
interface ServicePoint { service: string; count: number; }
interface RecentEnquiry {
  _id: string;
  name: string;
  email: string;
  service_name: string;
  selected_plan: string;
  is_read: boolean;
  createdAt: string;
}

/* ── Helpers ────────────────────────────────────────── */
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

/* ── Stat card ──────────────────────────────────────── */
function StatCard({
  label, value, sub, icon, accent,
}: {
  label: string; value: number | string; sub?: string;
  icon: React.ReactNode; accent: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-gray-100 p-4 flex flex-col gap-3 shadow-sm">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: `${accent}14` }}>
        <span style={{ color: accent }}>{icon}</span>
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-black text-gray-900 leading-tight mt-1 truncate">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5 truncate">{sub}</p>}
      </div>
    </div>
  );
}

/* ── Main ────────────────────────────────────────────── */
export default function DashboardPage() {
  const [stats, setStats]       = useState<Stats | null>(null);
  const [days, setDays]         = useState<DayPoint[]>([]);
  const [services, setServices] = useState<ServicePoint[]>([]);
  const [recent, setRecent]     = useState<RecentEnquiry[]>([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then((r) => r.json())
      .then((d) => {
        setStats(d.stats);
        setDays(d.last14Days ?? []);
        setServices(d.byService ?? []);
        setRecent(d.recentEnquiries ?? []);
      })
      .finally(() => setLoading(false));
  }, []);

  /* ── Chart options ──────────────────────────────── */
  const areaOptions = useMemo<ApexCharts.ApexOptions>(() => ({
    chart: { type: "area", toolbar: { show: false }, background: "transparent" },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2.5, colors: ["#f97316"] },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.02, stops: [0, 100],
        colorStops: [
          { offset: 0,   color: "#f97316", opacity: 0.35 },
          { offset: 100, color: "#f97316", opacity: 0.02 },
        ],
      },
    },
    markers: { size: 0, hover: { size: 5, sizeOffset: 2 } },
    xaxis: {
      categories: days.map((d) =>
        new Date(d.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })
      ),
      labels: { style: { colors: "#9ca3af", fontSize: "11px" }, rotate: -30 },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: { colors: "#9ca3af", fontSize: "11px" },
        formatter: (v) => Math.round(v).toString(),
      },
      min: 0,
    },
    grid: {
      borderColor: "#f3f4f6", strokeDashArray: 4,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } },
    },
    tooltip: {
      theme: "light",
      y: { formatter: (v) => `${v} enquiry${v !== 1 ? "s" : ""}` },
    },
  }), [days]);

  const areaSeries = useMemo(
    () => [{ name: "Enquiries", data: days.map((d) => d.count) }],
    [days]
  );

  const donutOptions = useMemo<ApexCharts.ApexOptions>(() => ({
    chart: { type: "donut", background: "transparent" },
    labels: services.map((s) => s.service || "Unknown"),
    colors: ["#f97316", "#3b82f6", "#a855f7", "#22c55e", "#ec4899", "#eab308", "#06b6d4"],
    legend: { position: "bottom", fontSize: "12px", labels: { colors: "#6b7280" } },
    dataLabels: { enabled: false },
    plotOptions: {
      pie: {
        donut: {
          size: "72%",
          labels: {
            show: true,
            total: {
              show: true, label: "Total", color: "#6b7280", fontSize: "13px",
              formatter: (w) =>
                w.globals.seriesTotals.reduce((a: number, b: number) => a + b, 0).toString(),
            },
          },
        },
      },
    },
    tooltip: { y: { formatter: (v) => `${v} enquiries` } },
  }), [services]);

  const donutSeries = useMemo(() => services.map((s) => s.count), [services]);

  /* ── Skeleton ───────────────────────────────────── */
  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-16 w-72 bg-gray-100 rounded-xl" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-28 rounded-2xl bg-gray-100" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 h-72 rounded-2xl bg-gray-100" />
          <div className="h-72 rounded-2xl bg-gray-100" />
        </div>
        <div className="h-64 rounded-2xl bg-gray-100" />
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* ── Welcome ───────────────────────────────────── */}
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <p className="text-sm text-gray-400 font-medium">{getGreeting()}</p>
          <h1 className="text-3xl font-black text-gray-900 leading-tight">
            Madhuranjan <span className="text-orange-500">.</span>
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long", day: "numeric", month: "long", year: "numeric",
            })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/enquiries"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors shadow-sm">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Enquiries
          </Link>
          <Link href="/admin/projects/create"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600 transition-colors shadow-sm">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Project
          </Link>
        </div>
      </div>

      {/* ── Stat Cards ────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Enquiries" value={stats?.totalEnquiries ?? 0} sub="all time" accent="#3b82f6"
          icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>}
        />
        <StatCard
          label="Unread" value={stats?.unreadEnquiries ?? 0}
          sub={stats?.unreadEnquiries ? "need attention" : "all caught up"} accent="#f97316"
          icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>}
        />
        <StatCard
          label="Today" value={stats?.todayEnquiries ?? 0} sub="new today" accent="#22c55e"
          icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>}
        />
        <StatCard
          label="Live Projects" value={`${stats?.liveProjects ?? 0} / ${stats?.totalProjects ?? 0}`}
          sub="published" accent="#a855f7"
          icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>}
        />
      </div>

      {/* ── Charts Row ────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Area chart */}
        <div className="lg:col-span-2 rounded-2xl bg-white border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-gray-800">Enquiries Over Time</h2>
              <p className="text-xs text-gray-400 mt-0.5">Last 14 days</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600 border border-orange-100">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              Live
            </span>
          </div>
          <ApexChart type="area" options={areaOptions} series={areaSeries} height={230} width="100%" />
        </div>

        {/* Donut chart */}
        <div className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm">
          <div className="mb-2">
            <h2 className="text-sm font-bold text-gray-800">By Service</h2>
            <p className="text-xs text-gray-400 mt-0.5">All enquiries breakdown</p>
          </div>
          {services.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-52 text-gray-300">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-2">
                <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>
              </svg>
              <p className="text-sm">No data yet</p>
            </div>
          ) : (
            <ApexChart type="donut" options={donutOptions} series={donutSeries} height={240} width="100%" />
          )}
        </div>
      </div>

      {/* ── Recent Enquiries ──────────────────────────── */}
      <div className="rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div>
            <h2 className="text-sm font-bold text-gray-800">Recent Enquiries</h2>
            <p className="text-xs text-gray-400 mt-0.5">Latest messages from potential clients</p>
          </div>
          <Link href="/admin/enquiries" className="text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors">
            View all →
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-14 text-gray-300">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <p className="text-sm">No enquiries yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50/60 border-b border-gray-100">
                  <th className="px-5 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Client</th>
                  <th className="px-5 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Service</th>
                  <th className="px-5 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Plan</th>
                  <th className="px-5 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Date</th>
                  <th className="px-5 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recent.map((e) => (
                  <tr key={e._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                          <span className="text-[11px] font-black text-orange-600">
                            {e.name.trim().charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800 leading-tight">{e.name}</p>
                          <p className="text-[11px] text-gray-400">{e.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 max-w-40">
                      <span className="text-gray-700 font-medium block truncate">{e.service_name || "—"}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      {e.selected_plan ? (
                        <span className="inline-flex rounded-md bg-gray-100 px-2 py-0.5 text-[11px] font-semibold text-gray-600">
                          {e.selected_plan}
                        </span>
                      ) : <span className="text-gray-300">—</span>}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-gray-500 text-[12px]">{formatDate(e.createdAt)}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      {e.is_read ? (
                        <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-500">
                          Read
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-1 text-[11px] font-bold text-orange-600">
                          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                          New
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
