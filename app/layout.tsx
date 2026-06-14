import type { Metadata } from "next";
import "./globals.css";
import { CustomCursor } from "@/src/components/ui/CustomCursor";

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
        {children}
      </body>
    </html>
  );
}
