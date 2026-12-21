 import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DATAPAPA | Data Made Affordable",
  description: "Affordable data bundles in Ghana.",
  applicationName: "DATAPAPA",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "DATAPAPA",
  },
  icons: {
    icon: "/datapapa-logo.jpg",
    apple: "/datapapa-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
  {children}
  <script
    dangerouslySetInnerHTML={{
      __html: `
        if ("serviceWorker" in navigator) {
          window.addEventListener("load", () => {
            navigator.serviceWorker.register("/sw.js")
              .catch((error) => console.error("Service Worker:", error));
          });
        }
      `,
    }}
  />
</body>
    </html>
  );
}
