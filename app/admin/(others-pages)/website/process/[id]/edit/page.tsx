"use client";
import ProcessStepForm, { ProcessStepFormData } from "@/src/admin/components/process/ProcessStepForm";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditProcessPage() {
  const { id } = useParams<{ id: string }>();
  const router  = useRouter();
  const [initial, setInitial] = useState<ProcessStepFormData | null>(null);

  useEffect(() => {
    fetch(`/api/admin/process/${id}`)
      .then((r) => r.json())
      .then((d) => setInitial(d.step));
  }, [id]);

  const handleSubmit = async (data: ProcessStepFormData) => {
    const res = await fetch(`/api/admin/process/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) { const d = await res.json(); throw new Error(d.error ?? "Failed"); }
    router.push("/admin/website/process");
  };

  if (!initial) return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="h-8 w-8 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Link href="/admin/website/process"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Edit Step</h1>
          <p className="text-sm text-gray-400 mt-0.5">{initial.title}</p>
        </div>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-theme-xs">
        <ProcessStepForm initial={initial} onSubmit={handleSubmit} submitLabel="Save Changes" />
      </div>
    </div>
  );
}
