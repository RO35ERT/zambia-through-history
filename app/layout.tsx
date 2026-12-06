import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader, SiteFooter } from "@/components/shared/SiteChrome";

export const metadata: Metadata = {
  title: { default: "Zambia Through History", template: "%s | Zambia Through History" },
  description: "An independently researched historical record of Zambia, from prehistory to 31 December 2025.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
