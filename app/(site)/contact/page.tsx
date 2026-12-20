import type { Metadata } from "next";
import { EMAIL, GITHUB, HARNESS_GITHUB, ISSUES } from "@/components/site/chrome";
import { PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon, type IconName } from "@/components/pixel/pixel-icon";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the ramya ai team about the raminfer and ramharness betas, partnerships or press.",
  alternates: { canonical: "/contact" },
};

const WAYS: { icon: IconName; title: string; body: string; cta: string; href: string; tone: string }[] = [
  { icon: "scroll", title: "Email the team", body: "Feedback, partnerships, press, or anything else. We read every email.", cta: "ramya.ai.official@gmail.com", href: EMAIL, tone: "grass" },
  { icon: "chip", title: "A bug in raminfer", body: "Open an issue with the command you ran and what raminfer probe prints.", cta: "raminfer issues", href: ISSUES, tone: "water" },
  { icon: "window", title: "A bug in ramharness", body: "Open an issue with what you asked and what ramharness doctor prints.", cta: "ramharness issues", href: `${HARNESS_GITHUB}/issues`, tone: "water" },
  { icon: "heart", title: "Read the source", body: "Both projects are open on GitHub. Stars and pull requests are welcome.", cta: "github.com/suyashkrishangarg", href: GITHUB.replace("/raminfer", ""), tone: "stone" },
];

export default function ContactPage() {
  return (
    <>
      <PixelNav current="contact" />
      <main id="main">
        <section className="px-hero px-hero--page px-hero--short" data-hero aria-labelledby="hero-h">
          <canvas className="px-hero__glow" data-dither="6" aria-hidden="true" />
          <div className="px-wrap px-hero__solo">
            <p className="px-kicker px-kicker--line">Say hello</p>
            <h1 className="px-h1" id="hero-h">
              <span className="px-h1__line">
                Contact the <span className="px-mark">ramya ai</span> team
              </span>
            </h1>
            <p className="px-lead">Feedback on the betas, partnerships, press or a bug report. Pick the path that fits.</p>
          </div>
        </section>
        <section className="px-section px-tint" aria-label="Ways to reach us">
          <div className="px-wrap">
            <div className="px-cards px-cards--2" data-stagger>
              {WAYS.map((w) => (
                <a className={`px-card px-card--${w.tone} px-card--link`} key={w.title} href={w.href} data-tilt="7">
                  <div className="px-card__in">
                    <span className="px-card__ico">
                      <PixelIcon name={w.icon} size={46} />
                    </span>
                    <h2 className="px-h3">{w.title}</h2>
                    <p>{w.body}</p>
                    <span className="px-link">{w.cta} →</span>
                  </div>
                  <span className="px-card__glare" aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="px-small px-muted px-center" style={{ marginTop: 28 }}>Based in India. We usually reply within two working days.</p>
          </div>
        </section>
      </main>
      <PixelFooter title="Or just try them" line="raminfer and ramharness are free betas. Your feedback shapes what ships next." />
    </>
  );
}
