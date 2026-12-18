import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DATAPAPA | Data Made Affordable",
  description: "Buy affordable data bundles with DATAPAPA."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
