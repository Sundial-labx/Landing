
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const nevera = localFont({
  src: "../../public/fonts/Nevera.otf",
  variable: "--font-nevera",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sundial Labs",
  description:
    "We turn ideas into impact. A team of creative thinkers, designers and developers building technology-driven solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${nevera.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
