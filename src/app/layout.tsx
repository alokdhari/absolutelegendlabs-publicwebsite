import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://absolutelegendlabs.com"),
  title: "Absolute Legend Labs | Practical AI & Software for Real People",
  description:
    "A Surrey-based product and AI studio building useful websites, automations and AI tools for real people and independent businesses across the UK.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Absolute Legend Labs | Practical AI & Software for Real People",
    description: "Useful websites, practical AI and less faff. Built in Surrey for real work.",
    url: "https://absolutelegendlabs.com",
    siteName: "Absolute Legend Labs",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Absolute Legend Labs",
    description: "Practical AI and software built for real people.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
