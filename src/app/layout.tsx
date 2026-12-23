import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://zrf-ibyq.vercel.app"),
  title: "SolarGrid | Gov-Monitored Local Solar Grid",
  description:
    "SolarGrid connects local solar entrepreneurs to nearby households under transparent government oversight and tariff regulation. ZRF 3rd Annual Science Fair 2026 – Dhaka Division.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "SolarGrid | Gov-Monitored Local Solar Grid",
    description:
      "Local solar entrepreneurs powering ~100 households under transparent government oversight. ZRF 3rd Annual Science Fair 2026 – Dhaka Division (ES 022).",
    url: "https://zrf-ibyq.vercel.app",
    siteName: "SolarGrid",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#F8FAFC] text-slate-900 antialiased">
        <Nav />
        {children}
      </body>
    </html>
  );
}
