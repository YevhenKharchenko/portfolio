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

export const metadata: Metadata = {
  title: "Yevhen Kharchenko — Full-Stack Developer",
  description: "Personal portfolio of Yevhen Kharchenko, Full-Stack Developer.",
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
