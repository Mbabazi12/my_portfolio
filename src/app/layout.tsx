import type { Metadata } from "next";
import { Playfair_Display, Syne, DM_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mbabazi Diane — Frontend & Mobile Developer",
  description:
    "Portfolio of Mbabazi Diane, a Frontend & Mobile Developer based in Kigali, Rwanda. Specialising in React Native, Next.js, and TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${syne.variable} ${dmMono.variable}`}
    >
      <body className="font-syne antialiased">{children}</body>
    </html>
  );
}
