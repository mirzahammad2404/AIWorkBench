import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  metadataBase: new URL("https://aiworkbenches.tech"),
  title: { default: "AI Workbenches: Free AI Prompt Tools and Utilities", template: "%s | AI Workbenches" },
  description: "Free browser tools, a prompt analyzer and enhancer, QR generators, image tools and guides. Nothing you type is uploaded.",
  openGraph: { title: "AI Workbenches", description: "Free tools that stay in your browser.", type: "website" },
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
