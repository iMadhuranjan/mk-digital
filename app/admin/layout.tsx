import type { Metadata } from "next";
import React from "react";
import "./admin.css";
import "flatpickr/dist/flatpickr.css";
import AdminLayoutClient from "@/src/admin/layout/AdminLayoutClient";

export const metadata: Metadata = {
  title: {
    default: "Admin Panel | MK Digital",
    template: "%s | MK Digital Admin",
  },
  description: "MK Digital internal admin panel for managing website content, projects, and enquiries.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
