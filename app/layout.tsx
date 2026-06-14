import type { Metadata } from "next";
import "./globals.css";
import { CustomCursor } from "@/src/components/ui/CustomCursor";
import SmoothScroll from "@/src/components/ui/SmoothScroll";

export const metadata: Metadata = {
  title: "MK Digital",
  description: "Digital Marketing Agency",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-body antialiased cursor-none">
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
