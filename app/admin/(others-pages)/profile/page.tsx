"use client";
import { useAdminUser } from "@/src/admin/context/AdminUserContext";
import React, { useEffect, useState } from "react";

function Avatar({ name, photo, size = 96 }: { name: string; photo: string; size?: number }) {
  if (photo) {
    return <img src={photo} alt={name} className="rounded-full object-cover ring-4 ring-white shadow-md" style={{ width: size, height: size }} />;
  }
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <span
      className="flex items-center justify-center rounded-full bg-brand-500 text-white font-bold ring-4 ring-white shadow-md"
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {initials || "A"}
    </span>
  );
}

function Field({
  label, value, onChange, type = "text", placeholder = "", disabled = false, hint = "",
}: {
  label: string; value: string; onChange?: (v: string) => void;
  type?: string; placeholder?: string; disabled?: boolean; hint?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        placeholder={placeholder}
        disabled={disabled}
        className={`h-11 w-full rounded-xl border px-4 text-sm transition-all ${
          disabled
            ? "border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed"
            : "border-gray-200 bg-white text-gray-800 placeholder:text-gray-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
        }`}
      />
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
    </div>
  );
}

export default function ProfilePage() {
  const { admin, refetch } = useAdminUser();

  const [name, setName]         = useState("");
  const [username, setUsername] = useState("");
  const [photo, setPhoto]       = useState("");
  const [saving, setSaving]     = useState(false);
  const [saveMsg, setSaveMsg]   = useState<{ text: string; ok: boolean } | null>(null);

  const [curPw, setCurPw]       = useState("");
  const [newPw, setNewPw]       = useState("");
  const [confPw, setConfPw]     = useState("");
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMsg, setPwMsg]       = useState<{ text: string; ok: boolean } | null>(null);

  useEffect(() => {
    if (admin) {
      setName(admin.name);
      setUsername(admin.username ?? "");
      setPhoto(admin.photo ?? "");
    }
  }, [admin]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setSaveMsg(null);
    const res = await fetch("/api/admin/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, username, photo }),
    });
    const data = await res.json();
    setSaving(false);
    setSaveMsg({ text: res.ok ? "Profile updated successfully." : (data.error ?? "Failed to update"), ok: res.ok });
    if (res.ok) refetch();
    setTimeout(() => setSaveMsg(null), 4000);
  };

  const handlePasswordSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPw !== confPw) { setPwMsg({ text: "Passwords don't match", ok: false }); return; }
    setPwSaving(true); setPwMsg(null);
    const res = await fetch("/api/admin/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword: curPw, newPassword: newPw }),
    });
    const data = await res.json();
    setPwSaving(false);
    setPwMsg({ text: res.ok ? "Password changed successfully." : (data.error ?? "Failed"), ok: res.ok });
    if (res.ok) { setCurPw(""); setNewPw(""); setConfPw(""); }
    setTimeout(() => setPwMsg(null), 4000);
  };

  if (!admin) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="h-10 w-10 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
    </div>
  );

  return (
    <div className="space-y-6">

      {/* ── Page title ─────────────────────────────────────────────── */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-sm text-gray-400 mt-1">Manage your account details and password.</p>
      </div>

      {/* ── Two-column grid ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">

        {/* ── Left: Account Info (3 / 5) ──────────────────────────── */}
        <div className="xl:col-span-3">
          <div className="rounded-2xl border border-gray-200 bg-white shadow-theme-xs overflow-hidden">

            {/* Card header with avatar */}
            <div className="px-6 py-6 flex items-center gap-5 border-b border-gray-100 bg-gray-50">
              <Avatar name={name} photo={photo} size={72} />
              <div>
                <h2 className="text-lg font-bold text-gray-900">{admin.name}</h2>
                <p className="text-sm text-gray-400">{admin.email}</p>
                <span className="mt-1.5 inline-flex items-center rounded-full bg-brand-50 px-3 py-0.5 text-xs font-semibold text-brand-600 capitalize">
                  {admin.role}
                </span>
              </div>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Full Name"  value={name}     onChange={setName}     placeholder="Your full name" />
                <Field label="Username"   value={username} onChange={setUsername} placeholder="username" />
              </div>
              <Field
                label="Email"
                value={admin.email}
                disabled
                hint="Email is tied to ENV credentials and cannot be changed here."
              />
              <Field label="Photo URL" value={photo} onChange={setPhoto} placeholder="https://example.com/avatar.jpg" />

              <div className="flex items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex w-fit items-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors"
                >
                  {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
                  {saving ? "Saving…" : "Save Changes"}
                </button>
                {saveMsg && (
                  <span className={`text-sm font-medium ${saveMsg.ok ? "text-green-600" : "text-red-500"}`}>
                    {saveMsg.text}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* ── Right: Change Password (2 / 5) ──────────────────────── */}
        <div className="xl:col-span-2">
          <div className="rounded-2xl border border-gray-200 bg-white shadow-theme-xs overflow-hidden">
            <div className="border-b border-gray-100 bg-gray-50 px-6 py-5">
              <h2 className="text-base font-bold text-gray-800">Change Password</h2>
              <p className="text-sm text-gray-400 mt-0.5">Minimum 8 characters required.</p>
            </div>
            <form onSubmit={handlePasswordSave} className="p-6 space-y-5">
              <Field label="Current Password" value={curPw} onChange={setCurPw} type="password" placeholder="••••••••" />
              <Field label="New Password"     value={newPw} onChange={setNewPw} type="password" placeholder="••••••••" />
              <Field label="Confirm Password" value={confPw} onChange={setConfPw} type="password" placeholder="••••••••" />

              {/* Strength bar */}
              {newPw && (
                <div className="flex items-center gap-1.5">
                  {[4, 6, 8, 10].map((n) => (
                    <div
                      key={n}
                      className={`h-1.5 flex-1 rounded-full transition-colors ${
                        newPw.length >= n
                          ? newPw.length >= 10 ? "bg-green-400" : newPw.length >= 8 ? "bg-brand-400" : "bg-yellow-400"
                          : "bg-gray-200"
                      }`}
                    />
                  ))}
                  <span className="text-xs text-gray-400 ml-1 w-12">
                    {newPw.length < 6 ? "Weak" : newPw.length < 8 ? "Fair" : newPw.length < 10 ? "Good" : "Strong"}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={pwSaving || !curPw || !newPw || !confPw}
                  className="inline-flex w-fit items-center gap-2 rounded-xl bg-gray-800 px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-900 disabled:opacity-50 transition-colors"
                >
                  {pwSaving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
                  {pwSaving ? "Updating…" : "Update Password"}
                </button>
                {pwMsg && (
                  <span className={`text-sm font-medium ${pwMsg.ok ? "text-green-600" : "text-red-500"}`}>
                    {pwMsg.text}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
