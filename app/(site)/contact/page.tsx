import type { Metadata } from "next";
import { navHtml, footerHtml } from "@/components/site/chrome";
import { CONTACT_MAIN } from "@/components/site/inner";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the ramya ai team about the raminfer beta, ramharness, partnerships or press.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <header className="nav" dangerouslySetInnerHTML={{ __html: navHtml("/", "contact") }} />
      <main id="top" dangerouslySetInnerHTML={{ __html: CONTACT_MAIN }} />
      <footer
        className="footer closing footer--dark ground-inverse"
        id="contact"
        aria-labelledby="close-h"
        dangerouslySetInnerHTML={{
          __html: footerHtml("/", {
            h2: "Try raminfer on your laptop",
            line: "Free for Windows and Linux. No account and no installer.",
          }),
        }}
      />
    </>
  );
}
