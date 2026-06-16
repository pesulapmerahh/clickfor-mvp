import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/shared";
import { cn } from "@/lib/utils";

import "./globals.css";

const commune = localFont({
  src: [{ path: "./fonts/Commune.ttf", weight: "400", style: "normal" }],
  variable: "--font-sans",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "clickfor.run - Platform Operasional Kedai Digital",
  description:
    "Satu platform untuk seluruh operasional kedai kamu: pemesanan via QR code, POS kasir real-time, dashboard bisnis dengan AI insight, dan manajemen karyawan.",
  keywords: "QR menu, POS, restoran, UMKM, digital ordering",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased font-sans",
        inter.className,
        commune.variable
      )}
    >
      <body className="min-h-full">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
