import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import type { ReactNode } from "react";

import { Header } from "@/components/Header/Header";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

export const viewport: Viewport = {
  themeColor: "#08090A",
};

const title = "Yevhen Kharchenko — Full-Stack Developer";
const description =
  "Yevhen Kharchenko is a Full-Stack Developer based in Kharkiv, Ukraine. Explore his TypeScript, React and Node.js projects and commercial experience.";

const origin = process.env.PORTFOLIO_ORIGIN;
const pageUrl = origin ? new URL("/", origin) : undefined;
const images = origin
  ? [
      {
        url: new URL("/social-preview.png", origin),
        width: 1200,
        height: 630,
        type: "image/png",
        alt: title,
      },
    ]
  : undefined;

export const metadata: Metadata = {
  title,
  description,
  alternates: pageUrl ? { canonical: pageUrl } : undefined,
  openGraph: { type: "website", url: pageUrl, title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={geist.variable}>
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Header />
        {children}
      </body>
    </html>
  );
}
