"use client";
import ClientLogoForm, { ClientLogoFormData } from "@/src/admin/components/clients/ClientLogoForm";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateClientPage() {
  const router = useRouter();

  const handleSubmit = async (data: ClientLogoFormData) => {
    const res = await fetch("/api/admin/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) { const d = await res.json(); throw new Error(d.error ?? "Failed"); }
    router.push("/admin/website/clients");
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Link href="/admin/website/clients"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Add Client</h1>
          <p className="text-sm text-gray-400 mt-0.5">Add a client logo to the ticker strip.</p>
        </div>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-theme-xs">
        <ClientLogoForm onSubmit={handleSubmit} submitLabel="Add Client" />
      </div>
    </div>
  );
}
