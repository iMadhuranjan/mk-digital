import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Manage client testimonials and reviews shown on the MK Digital homepage.",
};

export default function TestimonialsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
