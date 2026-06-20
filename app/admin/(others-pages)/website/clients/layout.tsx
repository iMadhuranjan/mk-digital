import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Logos",
  description: "Manage client logos displayed in the clients section on the MK Digital homepage.",
};

export default function ClientsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
