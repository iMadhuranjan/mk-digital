import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Manage homepage service cards — add, edit, and reorder services displayed on the MK Digital website.",
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
