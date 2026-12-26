import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Newsreader, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";

const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", adjustFontFallback: false });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-sans" });

export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light", themeColor: "#F2FAFA" };
export const metadata: Metadata = {
  metadataBase: new URL("https://aiworkbenches.tech"),
  title: { default: "Free Prompt Enhancer and Analyzer | AI Workbenches", template: "%s | AI Workbenches" },
  description: "Free prompt enhancer. Enter your role, use case and rough prompt, get a structured prompt back with red flags and fixes. Nothing you type is uploaded.",
  alternates: { canonical: "/" },
  openGraph: { title: "AI Workbenches, free prompt enhancer", description: "Free prompt enhancer. Enter your role, use case and rough prompt, get a structured prompt back with red flags and fixes. Nothing you type is uploaded.", url: "https://aiworkbenches.tech/", siteName: "AI Workbenches", type: "website", locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "AI Workbenches, free prompt enhancer. Rough idea in, ready prompts out." }] },
  twitter: { card: "summary_large_image", title: "AI Workbenches, free prompt enhancer", description: "Free prompt enhancer. Enter your role, use case and rough prompt, get a structured prompt back with red flags and fixes. Nothing you type is uploaded.", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "AI Workbenches, free prompt enhancer. Rough idea in, ready prompts out." }] },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-0Y5KY4EV0T" strategy="lazyOnload" />
        <Script id="google-analytics" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-0Y5KY4EV0T');`}
        </Script>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: "AI Workbenches", alternateName: "aiworkbenches.tech", inLanguage: "en", url: "https://aiworkbenches.tech/",
          publisher: { "@type": "Person", name: "Hammad Mustafa", sameAs: ["https://www.linkedin.com/in/hammad-mustafa-69b264385/", "https://github.com/mirzahammad2404"] } }} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
