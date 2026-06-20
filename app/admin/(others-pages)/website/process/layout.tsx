import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Process",
  description: "Manage the process steps shown on the MK Digital homepage — add, edit, and reorder steps.",
};

export default function ProcessLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
