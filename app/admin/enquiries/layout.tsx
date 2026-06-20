import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enquiries",
  description: "View and manage all client enquiries submitted through the MK Digital website contact forms.",
};

export default function EnquiriesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
