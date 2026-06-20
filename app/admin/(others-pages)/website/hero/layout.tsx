import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hero Section",
  description: "Edit the homepage hero — headline, badge, subtext, CTA buttons, and stats.",
};

export default function HeroLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
