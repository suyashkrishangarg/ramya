import type { Metadata, Viewport } from "next";
import { Inter, Pixelify_Sans } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { PixelFX } from "@/components/pixel/fx";
import "./pixel.css";

/*
  the public site: plain, exact pages on bone paper, with the pixel afternoon at the top and the
  evening at the end. The scenes and the leaves are canvases (components/pixel/world.ts); every
  moving part is driven by one effects engine (components/pixel/fx.tsx).
*/

const display = Pixelify_Sans({ subsets: ["latin"], variable: "--f-display", display: "swap" });
const text = Inter({ subsets: ["latin"], variable: "--f-text", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ramyaai.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ramya ai: big models on the computer you already own",
    template: "%s · ramya ai",
  },
  description:
    "raminfer is the fastest way to run models up to 40B parameters on your own computer. ramharness is an open agent harness for coding and knowledge work: any model, local or cloud, in a sandbox, with a session log you can replay.",
  applicationName: "ramya ai",
  authors: [{ name: "ramya ai", url: siteUrl }],
  creator: "ramya ai",
  publisher: "ramya ai",
  category: "technology",
  keywords: [
    "ramya ai",
    "raminfer",
    "local llm",
    "local ai",
    "llm inference engine",
    "run llm on cpu",
    "windows llm",
    "llama.cpp alternative",
    "ollama alternative",
    "qwen3.5",
    "hybrid ai agents",
    "ramharness",
    "ai agent harness",
    "claude code alternative",
  ],
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "ramya ai",
    title: "ramya ai: big models on the computer you already own",
    description:
      "raminfer runs models up to 40B on your own computer; ramharness is an open agent harness for any model, in a sandbox. Both free and open source.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ramya ai: big models on the computer you already own",
    description:
      "raminfer runs models up to 40B on your own computer; ramharness is an open agent harness for any model, in a sandbox. Both free and open source.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/brand/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f5ee",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ramya ai",
    alternateName: ["ramya", "ramyaai"],
    url: siteUrl,
    logo: `${siteUrl}/brand/icon-512.png`,
    description:
      "ramya ai builds open-source AI tools: raminfer runs models up to 40B on your own computer, and ramharness is an open agent harness for any model, local or cloud.",
    foundingLocation: { "@type": "Place", name: "India" },
  };
  const app = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "raminfer",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Windows 10, Windows 11, Linux",
    softwareVersion: "0.1.1",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    downloadUrl: "https://github.com/suyashkrishangarg/raminfer/releases",
  };
  const harness = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "ramharness",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Windows 10, Windows 11, Linux, macOS",
    softwareVersion: "0.10.0",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    downloadUrl: "https://github.com/suyashkrishangarg/ramharness/releases/latest",
  };

  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        {/* hide what animates in only when scripts run, before the first paint */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <JsonLd data={[organization, app, harness]} />
        {children}
        <PixelFX />
      </body>
    </html>
  );
}
