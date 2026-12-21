import type { MetadataRoute } from "next";

/** pwa-style site manifest — reinforces brand name + icon for search surfaces */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ramya ai",
    short_name: "ramya",
    description:
      "raminfer runs models up to 40B parameters on your own computer; ramharness is an open agent harness for any model, local or cloud, in a sandbox.",
    start_url: "/",
    display: "standalone",
    background_color: "#0e120d",
    theme_color: "#0e120d",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}