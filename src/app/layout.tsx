import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inventory Tracker",
  description:
    "Made for the Web development class in the University of Debrecen (2026/27/1)",
  authors: [{ name: "Tamás Horneczki", url: "https://tamas.horneczki.hu/" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hu" suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
