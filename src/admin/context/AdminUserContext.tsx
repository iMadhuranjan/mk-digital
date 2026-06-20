"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

interface AdminUser {
  name: string;
  username: string;
  email: string;
  photo: string;
  role: string;
}

interface AdminUserCtx {
  admin: AdminUser | null;
  loading: boolean;
  refetch: () => void;
}

const Ctx = createContext<AdminUserCtx>({ admin: null, loading: true, refetch: () => {} });

export function AdminUserProvider({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setLoading(true);
    fetch("/api/admin/auth/me")
      .then((r) => r.json())
      .then((d) => setAdmin(d.admin ?? null))
      .catch(() => setAdmin(null))
      .finally(() => setLoading(false));
  }, [tick]);

  return (
    <Ctx.Provider value={{ admin, loading, refetch: () => setTick((t) => t + 1) }}>
      {children}
    </Ctx.Provider>
  );
}

export const useAdminUser = () => useContext(Ctx);
