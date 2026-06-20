"use client";
import FAQForm, { FAQFormData } from "@/src/admin/components/faq/FAQForm";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditFAQPage() {
  const { id } = useParams<{ id: string }>();
  const router  = useRouter();
  const [initial, setInitial] = useState<FAQFormData | null>(null);

  useEffect(() => {
    fetch(`/api/admin/faqs/${id}`)
      .then((r) => r.json())
      .then((d) => setInitial(d.faq));
  }, [id]);

  const handleSubmit = async (data: FAQFormData) => {
    const res = await fetch(`/api/admin/faqs/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const d = await res.json();
      throw new Error(d.error ?? "Failed");
    }
    router.push("/admin/website/faq");
  };

  if (!initial) return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="h-8 w-8 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Link href="/admin/website/faq" className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Edit FAQ</h1>
          <p className="text-sm text-gray-400 mt-0.5 line-clamp-1">{initial.question}</p>
        </div>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-theme-xs">
        <FAQForm initial={initial} onSubmit={handleSubmit} submitLabel="Save Changes" />
      </div>
    </div>
  );
}
