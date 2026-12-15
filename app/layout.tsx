import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SkillKwiz - Skill Assessment Solutions",
  description:
    "SkillKwiz provides innovative skill assessment solutions for recruitment and employee development.",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // suppressHydrationWarning: browser extensions (e.g. ones adding
  // crxlauncher-* attributes to <html> before React loads) mutate these
  // elements outside React's control. This silences only that one-level
  // attribute warning; real mismatches in children still get reported.
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          {/* Offset for the fixed header (72px) so banners never intersect it */}
          <main className="flex-grow pt-[72px]">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
