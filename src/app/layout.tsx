import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/src/components/Navbar";

export const metadata: Metadata = {
  title: "Inventory Tracker",
  description:
    "Made for the Web development class in the University of Debrecen (2026/27/1)",
  authors: [{ name: "Tamás Horneczki", url: "https://tamas.horneczki.hu/" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hu" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <Navbar />
        <div className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
          {children}
        </div>
      </body>
    </html>
  );
}