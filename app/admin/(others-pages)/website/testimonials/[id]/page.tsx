"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { ITestimonial } from "@/src/admin/models/Testimonial";

type Row = ITestimonial & { _id: string };

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">{label}</p>
      <div className="text-sm text-gray-800">{children}</div>
    </div>
  );
}

export default function ViewTestimonialPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<Row | null>(null);

  useEffect(() => {
    fetch(`/api/admin/testimonials/${id}`)
      .then((r) => r.json())
      .then((d) => setData(d.testimonial));
  }, [id]);

  if (!data) return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="h-8 w-8 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/admin/website/testimonials" className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Testimonial Detail</h1>
            <p className="text-sm text-gray-400 mt-0.5">{data.name}</p>
          </div>
        </div>
        <Link
          href={`/admin/website/testimonials/${id}/edit`}
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          Edit
        </Link>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-theme-xs space-y-6">
        {/* Identity */}
        <div className="flex items-center gap-5 pb-5 border-b border-gray-100">
          {data.photo ? (
            <img src={data.photo} alt={data.name} className="h-16 w-16 rounded-full object-cover ring-2 ring-gray-200" />
          ) : (
            <div className="h-16 w-16 rounded-full bg-brand-100 flex items-center justify-center text-xl font-bold text-brand-600">
              {data.name[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <h2 className="text-lg font-bold text-gray-900">{data.name}</h2>
            <p className="text-sm text-gray-500">{data.role}</p>
            <span className={`mt-1.5 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${data.is_active ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-500"}`}>
              {data.is_active ? "Active" : "Inactive"}
            </span>
          </div>
        </div>

        <Detail label="Quote">
          <blockquote className="border-l-2 border-brand-400 pl-4 italic text-gray-600 leading-relaxed">
            "{data.quote}"
          </blockquote>
        </Detail>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <Detail label="Accent Color">
            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full border border-gray-200" style={{ background: data.accent }} />
              {data.accent}
            </div>
          </Detail>
          <Detail label="Created">
            {new Date(data.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
          </Detail>
          <Detail label="Last Updated">
            {new Date(data.updatedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
          </Detail>
        </div>
      </div>
    </div>
  );
}
