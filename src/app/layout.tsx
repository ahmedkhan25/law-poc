import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeaderClient from "./components/SiteHeaderClient";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ecoheart Architecture",
  description: "Investor preview of the Ecoheart platform architecture",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-[var(--foreground)]`}
      >
        <SiteHeaderClient />
        <div className="mx-auto max-w-screen-2xl">
          {children}
        </div>
      </body>
    </html>
  );
}
