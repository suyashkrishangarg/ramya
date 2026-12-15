import type { Metadata, Viewport } from "next";
import { JsonLd } from "@/components/json-ld";
import { KitScripts } from "@/components/site/kit-scripts";
import { KitHead, KIT_HTML } from "@/components/site/kit-head";

/*
  the public site (/, /about, /contact) — built on the taste kit in public/assets.
  type: software (an ai company whose shipping product is a developer tool)
  deal: hero split · nav-mega · close-word · footer-dark · rhythm dark-band · buttons tonal ·
        mark: the client's own logo · palette lunar-grey-bronze · type chivo + chivo mono ·
        ground sand · effect gradient-mesh (hero frame) · card ground painterly-landscape (one panel)
  moments: counter-rolls (#speed, the benchmark figures) · liquid-type (#vision, the statement)
*/

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ramyaai.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ramya ai: local AI that runs on the laptop you own",
    template: "%s · ramya ai",
  },
  description:
    "raminfer, our open-beta engine, runs Qwen and other open models on an ordinary Windows or Linux laptop, up to 35B parameters on 16 GB of RAM.",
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
  ],
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "ramya ai",
    title: "ramya ai: local AI that runs on the laptop you own",
    description:
      "raminfer is in open beta: a free local LLM engine for Windows and Linux laptops.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ramya ai: local AI that runs on the laptop you own",
    description:
      "raminfer is in open beta: a free local LLM engine for Windows and Linux laptops.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/ramya_logo_blackbg.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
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
    logo: `${siteUrl}/ramya_logo_blackbg.png`,
    description:
      "ramya ai builds local-first AI: raminfer runs open models on your own computer, and ramharness sends only the hard steps to the cloud.",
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

  return (
    <html {...KIT_HTML} suppressHydrationWarning>
      <head>
        <KitHead moments />
      </head>
      <body suppressHydrationWarning>
        <JsonLd data={[organization, app]} />
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
