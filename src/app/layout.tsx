import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Yevhen Kharchenko — Full-Stack Developer",
  description: "Personal portfolio of Yevhen Kharchenko, Full-Stack Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
