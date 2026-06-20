import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Section",
  description: "Edit the 'Who We Are' section — heading, paragraphs, and CTA button.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
