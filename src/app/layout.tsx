import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.absolutelegendlabs.com"),
  title: {
    default: "Absolute Legend Labs | Practical AI & Software for Real People",
    template: "%s | Absolute Legend Labs",
  },
  description:
    "A Surrey-based product and AI studio building useful websites, automations and AI tools for real people and independent businesses across the UK.",
  applicationName: "Absolute Legend Labs",
  authors: [{ name: "Absolute Legend Labs", url: "https://www.absolutelegendlabs.com" }],
  creator: "Absolute Legend Labs",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Absolute Legend Labs | Practical AI & Software for Real People",
    description: "Useful websites, practical AI and less faff. Built in Surrey for real work.",
    url: "https://www.absolutelegendlabs.com",
    siteName: "Absolute Legend Labs",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/social-preview.png",
        width: 1200,
        height: 630,
        alt: "Absolute Legend Labs - practical AI and software built for real people",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Practical AI & Software for Real People",
    description: "Useful websites, practical AI and less faff. Built in Surrey for real work.",
    images: [
      {
        url: "/social-preview.png",
        alt: "Absolute Legend Labs - practical AI and software built for real people",
      },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
