import type { Metadata } from "next";
import { EMAIL, GITHUB, HARNESS_GITHUB, ISSUES } from "@/components/site/chrome";
import { PageTop, PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon, type IconName } from "@/components/pixel/pixel-icon";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the ramya ai team about raminfer and ramharness: feedback, bug reports, partnerships or press.",
  alternates: { canonical: "/contact" },
};

const WAYS: { icon: IconName; title: string; body: string; cta: string; href: string }[] = [
  { icon: "scroll", title: "Email the team", body: "Feedback, partnerships, press, or anything else. We read every email.", cta: "ramya.ai.official@gmail.com", href: EMAIL },
  { icon: "chip", title: "A bug in raminfer", body: "Open an issue with the command you ran and what raminfer probe prints.", cta: "raminfer issues", href: ISSUES },
  { icon: "window", title: "A bug in ramharness", body: "Open an issue with what you asked and what ramharness doctor prints.", cta: "ramharness issues", href: `${HARNESS_GITHUB}/issues` },
  { icon: "heart", title: "Read the source", body: "Both projects are open on GitHub. Stars and pull requests are welcome.", cta: "github.com/suyashkrishangarg", href: GITHUB.replace("/raminfer", "") },
];

export default function ContactPage() {
  return (
    <>
      <PixelNav current="contact" />
      <main id="main">
        <PageTop title="Contact" lead="Feedback, a problem, partnerships or press. We usually reply within two working days." />
        <section className="px-section" aria-label="Ways to reach us">
          <div className="px-wrap">
            <div className="px-cards px-cards--2">
              {WAYS.map((w) => (
                <a className="px-card px-frame" key={w.title} href={w.href}>
                  <span className="px-card__ico">
                    <PixelIcon name={w.icon} size={32} />
                  </span>
                  <h2 className="px-h3">{w.title}</h2>
                  <p>{w.body}</p>
                  <span className="px-link">{w.cta} →</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <PixelFooter title="Or start on your own." line="Both products are free, and each has a step-by-step guide." />
    </>
  );
}
