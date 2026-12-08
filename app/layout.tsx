import type { Metadata, Viewport } from "next";
import { Newsreader, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";

const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", adjustFontFallback: false });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-sans" });

export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export const metadata: Metadata = {
  metadataBase: new URL("https://aiworkbenches.tech"),
  title: { default: "Free Prompt Enhancer and Analyzer | AI Workbenches", template: "%s | AI Workbenches" },
  description: "Free prompt enhancer and prompt analyzer for 8 roles. Paste a rough prompt, get red flags, structure fixes and a copy ready prompt for ChatGPT, Gemini or Claude.",
  keywords: ["prompt enhancer", "prompt analyzer", "prompt checker", "improve ChatGPT prompts", "AI prompt generator"],
  authors: [{ name: "Hammad Mustafa" }],
  alternates: { canonical: "https://aiworkbenches.tech" },
  robots: { index: true, follow: true },
  openGraph: { title: "Free Prompt Enhancer and Analyzer | AI Workbenches", description: "Paste a rough prompt, get red flags and a structured prompt back. Free, no account, nothing uploaded.", url: "https://aiworkbenches.tech", siteName: "AI Workbenches", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: "Free Prompt Enhancer and Analyzer | AI Workbenches", description: "Paste a rough prompt, get red flags and a structured prompt back. Free, no account, nothing uploaded." },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <div className="progress" id="progress" />
        <Navbar />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: "AI Workbenches", url: "https://aiworkbenches.tech", description: "Free prompt enhancer and prompt analyzer for ChatGPT, Gemini and Claude.", publisher: { "@type": "Person", name: "Hammad Mustafa", url: "https://www.linkedin.com/in/hammad-mustafa-69b264385/" } }} />
        <main>{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
