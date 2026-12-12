import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SessionKeeper } from "./SessionKeeper";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chainsawsforguns",
  description: "Learn to climb trees and get paid without picking up a chainsaw.",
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
          <a className="logo" href="/">Chainsaws<b>for</b>guns</a>
          <a href="/">Home</a>
          <a href="/#hats">Cowboy hats</a>
          <Link href="/dashboard">My courses</Link>
        </nav>
        <Suspense fallback={null}><SessionKeeper /></Suspense>
        {children}
        <footer className="foot">
          <span>Chainsawsforguns · Tree climbing course and cowboy hats by Jyme.</span>
          <a href="/#disclaimer">Safety disclaimer</a>
        </footer>
      </body>
    </html>
  );
}
