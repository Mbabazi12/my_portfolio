import type { Metadata } from "next";
import { Cormorant_Garamond, Raleway, DM_Mono } from "next/font/google";
import "./globals.css";

// Charming high-contrast editorial serif — used for all headings & italic accents
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-playfair", // keep var name so components need no changes
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

// Elegant geometric sans — used for body copy, labels & UI
const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-syne", // keep var name so components need no changes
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
      className={`${cormorant.variable} ${raleway.variable} ${dmMono.variable}`}
    >
      <body className="font-syne antialiased">{children}</body>
    </html>
  );
}
