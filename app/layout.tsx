import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  metadataBase: new URL("https://aiworkbenches.tech"),
  title: { default: "AI Workbenches: Free Prompt Analyzer and Enhancer", template: "%s | AI Workbenches" },
  description: "A free prompt analyzer and enhancer for 8 roles, plus prompts and guides. Nothing you type is uploaded.",
  openGraph: { title: "AI Workbenches", description: "A free prompt enhancer that stays in your browser.", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
