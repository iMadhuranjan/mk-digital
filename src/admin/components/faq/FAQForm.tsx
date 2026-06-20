"use client";
import React, { useState } from "react";

export interface FAQFormData {
  question: string;
  answer: string;
  sort_order: number;
  is_active: boolean;
}

interface Props {
  initial?: Partial<FAQFormData>;
  onSubmit: (data: FAQFormData) => Promise<void>;
  submitLabel?: string;
}

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">{label}</label>
      {children}
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
    </div>
  );
}

const inputClass = "h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10";

export default function FAQForm({ initial, onSubmit, submitLabel = "Save" }: Props) {
  const [form, setForm] = useState<FAQFormData>({
    question:   initial?.question   ?? "",
    answer:     initial?.answer     ?? "",
    sort_order: initial?.sort_order ?? 0,
    is_active:  initial?.is_active  ?? true,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState("");

  const set = (key: keyof FAQFormData, value: string | boolean | number) =>
    setForm((p) => ({ ...p, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.question.trim() || !form.answer.trim()) {
      setError("Question and answer are required.");
      return;
    }
    setSaving(true); setError("");
    try {
      await onSubmit(form);
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="Question *">
        <input
          type="text"
          value={form.question}
          onChange={(e) => set("question", e.target.value)}
          placeholder="What services does MK Digital offer?"
          className={inputClass}
        />
      </Field>

      <Field label="Answer *">
        <textarea
          value={form.answer}
          onChange={(e) => set("answer", e.target.value)}
          rows={5}
          placeholder="Write the answer here..."
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 resize-none"
        />
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Sort Order" hint="Lower = shown first (1, 2, 3…)">
          <input
            type="number"
            value={form.sort_order}
            onChange={(e) => setForm((p) => ({ ...p, sort_order: Number(e.target.value) }))}
            min={0}
            className={inputClass}
          />
        </Field>

        <Field label="Status">
          <button
            type="button"
            onClick={() => set("is_active", !form.is_active)}
            className={`relative inline-flex h-11 w-full items-center gap-3 rounded-xl border px-4 text-sm font-medium transition-colors ${
              form.is_active ? "border-green-200 bg-green-50 text-green-700" : "border-gray-200 bg-gray-50 text-gray-500"
            }`}
          >
            <span className={`h-4 w-8 rounded-full transition-colors ${form.is_active ? "bg-green-500" : "bg-gray-300"}`}>
              <span className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${form.is_active ? "translate-x-4" : "translate-x-0"}`} />
            </span>
            {form.is_active ? "Active (visible on website)" : "Inactive (hidden from website)"}
          </button>
        </Field>
      </div>

      {error && <p className="text-sm font-medium text-red-500">{error}</p>}

      <div className="pt-1">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors"
        >
          {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
          {saving ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
