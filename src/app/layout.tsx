import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SessionKeeper } from "./SessionKeeper";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trees Into Cashflow",
  description: "Learn to climb trees and get paid without picking up a chainsaw.",
  icons: { icon: [{ url: "/logo.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }], apple: "/apple-touch-icon.png" },
  openGraph: { siteName: "Trees Into Cashflow", images: ["https://treesintocashflow.com/share-2.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Archivo:wght@400;500;700&display=swap" rel="stylesheet" />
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
          <span>Trees Into Cashflow · Tree climbing course and cowboy hats by Jyme.</span>
          <a href="/#disclaimer">Safety disclaimer</a>
        </footer>
      </body>
    </html>
  );
}
