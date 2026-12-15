import type { Metadata, Viewport } from "next";
import { KitHead, KIT_HTML } from "@/components/site/kit-head";
import { KitScripts } from "@/components/site/kit-scripts";
import "../globals.css";

/*
  the app pages: signup, profile, chat and the admin console. Same kit, palette and type as the
  public site (components/site/kit-head.tsx); the kit's system.css sits under Tailwind here, so the
  chat client and the admin console keep their Tailwind classes on the site's tokens.
*/

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ramyaai.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ramya ai",
    template: "%s · ramya ai",
  },
  description:
    "Join the ramharness waitlist: the ramya ai agent harness that runs routine steps on raminfer, free on your own computer.",
  applicationName: "ramya ai",
  formatDetection: { telephone: false },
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

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <html {...KIT_HTML} suppressHydrationWarning>
      <head>
        <KitHead layered />
      </head>
      <body suppressHydrationWarning>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
