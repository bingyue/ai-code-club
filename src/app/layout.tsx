import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";

import "./globals.css";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { site } from "@/lib/site-data";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const headingFont = Syne({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aicodeclub.vercel.app"),
  title: {
    default: `${site.name} | 人人都能用AI写代码`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "AI编程",
    "AI课程",
    "AI训练营",
    "Cursor",
    "AI Agent",
    "副业项目",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        suppressHydrationWarning
        className={`${bodyFont.variable} ${headingFont.variable} antialiased`}
      >
        <div className="min-h-screen bg-[linear-gradient(180deg,#fffdfa_0%,#fcfaf7_42%,#f8f5ff_100%)] text-slate-900">
          <div className="pointer-events-none fixed inset-0 -z-10">
            <div className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top,rgba(186,230,253,0.32),transparent_32%),radial-gradient(circle_at_75%_18%,rgba(224,231,255,0.38),transparent_30%),radial-gradient(circle_at_50%_120%,rgba(233,213,255,0.22),transparent_38%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.28),rgba(252,250,247,0.94))]" />
          </div>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
