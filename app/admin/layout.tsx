"use client";

import "./admin.css";
import "flatpickr/dist/flatpickr.css";
import { usePathname } from "next/navigation";
import { SidebarProvider } from "@/src/admin/context/SidebarContext";
import { ThemeProvider } from "@/src/admin/context/ThemeContext";
import { AdminUserProvider } from "@/src/admin/context/AdminUserContext";
import { useSidebar } from "@/src/admin/context/SidebarContext";
import AppHeader from "@/src/admin/layout/AppHeader";
import AppSidebar from "@/src/admin/layout/AppSidebar";
import Backdrop from "@/src/admin/layout/Backdrop";
import React from "react";

function AdminShell({ children }: { children: React.ReactNode }) {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();

  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
    ? "lg:ml-[290px]"
    : "lg:ml-[90px]";

  return (
    <div className="min-h-screen xl:flex">
      <AppSidebar />
      <Backdrop />
      <div className={`flex-1 transition-all duration-300 ease-in-out ${mainContentMargin}`}>
        <AppHeader />
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">{children}</div>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith("/admin/signin");

  if (isAuthPage) {
    return <ThemeProvider>{children}</ThemeProvider>;
  }

  return (
    <ThemeProvider>
      <AdminUserProvider>
        <SidebarProvider>
          <AdminShell>{children}</AdminShell>
        </SidebarProvider>
      </AdminUserProvider>
    </ThemeProvider>
  );
}
