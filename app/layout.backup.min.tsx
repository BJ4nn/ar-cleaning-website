import { Inter } from "next/font/google";

import Providers from "./providers";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AR Cleaning | Profesionálne tepovanie Bratislava",
  description:
    "AR Cleaning prináša profesionálne tepovanie sedačiek, matracov a kobercov v Bratislave a okolí.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="sk">
      <body className={`${inter.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
