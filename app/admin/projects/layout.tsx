import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Manage your portfolio projects — add, edit, publish, and organise case studies shown on the MK Digital website.",
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
