import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service Pages",
  description: "Create and manage the individual service pages displayed on the MK Digital website.",
};

export default function ServicePagesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
