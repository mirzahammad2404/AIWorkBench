import type { Metadata, Viewport } from "next";
import { Newsreader, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", adjustFontFallback: false });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-sans" });

export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export const metadata: Metadata = {
  metadataBase: new URL("https://aiworkbenches.tech"),
  title: { default: "AI Workbenches: Free Prompt Analyzer and Enhancer", template: "%s | AI Workbenches" },
  description: "A free prompt analyzer and enhancer for 8 roles, plus prompts and guides. Nothing you type is uploaded.",
  openGraph: { title: "AI Workbenches", description: "A free prompt enhancer that stays in your browser.", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <div className="progress" id="progress" />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
