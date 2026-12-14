import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SessionKeeper } from "./SessionKeeper";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trees Into Cashflow",
  description: "Learn to climb trees and get paid in tree work, with or without a chainsaw.",
  icons: { icon: [{ url: "/logo.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }], apple: "/apple-touch-icon.png" },
  openGraph: { siteName: "Trees Into Cashflow", images: ["https://treesintocashflow.com/share-5.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&display=swap" rel="stylesheet" />
      </head>
      <body>
        <nav className="nav">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <a className="logo" href="/"><img src="/logo.svg" alt="" width={40} height={40} /><span>Trees Into <b>Cashflow</b></span></a>
          <a href="/">Home</a>
          <a href="/#hats">Cowboy hats</a>
          <Link href="/dashboard">My courses</Link>
        </nav>
        <Suspense fallback={null}><SessionKeeper /></Suspense>
        {children}
        <footer className="foot">
          <span>Trees Into Cashflow · Tree climbing course and cowboy hats by chainsawforguns.</span>
          <span className="social"><a href="https://www.youtube.com/@chainsawforguns" target="_blank" rel="noopener">YouTube: chainsawforguns</a><a href="https://www.instagram.com/jyme420" target="_blank" rel="noopener">Instagram: @jyme420</a><a href="https://www.tiktok.com/@jyme420" target="_blank" rel="noopener">TikTok: @jyme420</a></span>
          <a href="/#disclaimer">Safety disclaimer &amp; copyright</a>
          <span style={{ flexBasis: "100%", fontSize: 13, opacity: 0.85 }}>Copyright © {new Date().getFullYear()} by Jyme Mclaurin · Trees Into Cashflow. All rights reserved. Course content is for enrolled students only. Do not copy or share.</span>
        </footer>
        <script src="/support.js" defer />
        <script src="/live.js" defer />
      </body>
    </html>
  );
}
