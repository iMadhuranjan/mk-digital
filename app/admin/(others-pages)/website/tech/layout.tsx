import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tech Stack",
  description: "Manage technology and tool items displayed in the tech stack section on the homepage.",
};

export default function TechLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
