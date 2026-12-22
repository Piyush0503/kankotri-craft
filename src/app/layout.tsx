import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Great_Vibes,
  Noto_Sans_Gujarati,
  Noto_Serif_Gujarati,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const notoSerifGujarati = Noto_Serif_Gujarati({
  variable: "--font-gujarati-serif",
  subsets: ["gujarati", "latin"],
  weight: ["500", "700"],
  display: "swap",
});

const notoSansGujarati = Noto_Sans_Gujarati({
  variable: "--font-gujarati-sans",
  subsets: ["gujarati", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kankotri Craft — Global Digital Wedding Invitation Studio",
  description:
    "Bespoke animated digital Kankotri & luxury Indian wedding invitation websites crafted with royal palettes, fluid animations, and heritage artistry. Explore live templates for Priya & Anup and Sagar Invitation.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12070d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${greatVibes.variable} ${notoSerifGujarati.variable} ${notoSansGujarati.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#12070d] text-[#fbf3ea] overflow-x-hidden selection:bg-[#e6c58f]/30 selection:text-[#fbf3ea]">
        {children}
      </body>
    </html>
  );
}
