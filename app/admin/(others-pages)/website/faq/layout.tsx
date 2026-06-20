import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Manage frequently asked questions displayed in the FAQ section of the MK Digital website.",
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
