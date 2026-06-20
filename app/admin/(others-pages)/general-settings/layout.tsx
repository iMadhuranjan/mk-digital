import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "General Settings",
  description: "Update site-wide settings — contact details, social links, phone, email, and address for MK Digital.",
};

export default function GeneralSettingsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
