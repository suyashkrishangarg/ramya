import type { Metadata } from "next";
import { navHtml, footerHtml } from "@/components/site/chrome";
import { ABOUT_MAIN } from "@/components/site/inner";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why ramya ai exists: AI cheap enough to use every day, with routine work running free on your own computer. Built in India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <header className="nav" dangerouslySetInnerHTML={{ __html: navHtml("/", "about") }} />
      <main id="top" dangerouslySetInnerHTML={{ __html: ABOUT_MAIN }} />
      <footer
        className="footer closing footer--dark ground-inverse"
        id="contact"
        aria-labelledby="close-h"
        dangerouslySetInnerHTML={{
          __html: footerHtml("/", {
            h2: "Try the engine we started with",
            line: "raminfer is free for Windows and Linux.",
          }),
        }}
      />
    </>
  );
}
