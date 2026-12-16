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
  description: "Free prompt enhancer. Enter your role, use case and rough prompt, get a structured prompt back with red flags and fixes. Nothing you type is uploaded.",
  alternates: { canonical: "https://aiworkbenches.tech" },
  openGraph: { title: "AI Workbenches, free prompt enhancer", description: "Rough idea in, ready prompts out. Free, in your browser.", url: "https://aiworkbenches.tech", siteName: "AI Workbenches", type: "website",
    images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: "AI Workbenches, free prompt enhancer", description: "Rough idea in, ready prompts out. Free, in your browser.", images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
};
const themeScript = `(function(){try{var t=localStorage.getItem('aw-theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: "AI Workbenches", url: "https://aiworkbenches.tech",
          publisher: { "@type": "Person", name: "Hammad Mustafa", sameAs: ["https://www.linkedin.com/in/hammad-mustafa-69b264385/", "https://github.com/mirzahammad2404"] } }} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
