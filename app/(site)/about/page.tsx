import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HARNESS_SETUP, RELEASES } from "@/components/site/chrome";
import { PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon, type IconName } from "@/components/pixel/pixel-icon";
import { SectionHead } from "@/components/pixel/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why ramya ai exists: AI cheap enough to use every day, with routine work running free on your own computer. Built in India.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES: { icon: IconName; title: string; body: string }[] = [
  { icon: "chip", title: "Keep the local engine free", body: "raminfer costs nothing to download or run. The cloud layer is priced for cost, not margin." },
  { icon: "lock", title: "Keep your files on your machine", body: "Routine work never leaves the computer. Only steps you send reach a cloud model." },
  { icon: "heart", title: "Let you leave with your data", body: "Bring your own API keys, read every step in the session log, and take your data with you." },
];

const TIMELINE: { when: string; what: string; body: string; done: boolean }[] = [
  { when: "Dec 2026", what: "raminfer v0.1.1", body: "The local engine, in open beta for Windows and Linux.", done: true },
  { when: "Dec 2026", what: "ramharness v0.3.0", body: "The agent harness: desktop app, CLI, VS Code extension and a one-click installer.", done: true },
  { when: "Next", what: "Ramya Flow", body: "Video and animation from a written description. Idea stage.", done: false },
];

export default function AboutPage() {
  return (
    <>
      <PixelNav current="about" />
      <main id="main">
        <section className="px-hero px-hero--page px-hero--short" data-hero aria-labelledby="hero-h">
          <canvas className="px-hero__glow" data-dither="6" aria-hidden="true" />
          <div className="px-wrap px-hero__solo">
            <p className="px-kicker px-kicker--line">About us</p>
            <h1 className="px-h1" id="hero-h">
              <span className="px-h1__line">A small AI company</span>
              <span className="px-h1__line">
                in <span className="px-mark">India</span>, building local-first
              </span>
            </h1>
            <p className="px-lead">
              ramya ai makes AI cheap enough to use every day. The routine work runs free on your own computer, and only the hard steps go to the cloud.
            </p>
            <dl className="px-facts" data-stagger>
              <div>
                <dt>Founded in</dt>
                <dd>India</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd>raminfer · ramharness</dd>
              </div>
              <div>
                <dt>Next</dt>
                <dd>Ramya Flow</dd>
              </div>
              <div>
                <dt>Source</dt>
                <dd>Open, on GitHub</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="px-section px-tint" aria-labelledby="story-h">
          <div className="px-wrap px-split px-split--top">
            <div>
              <SectionHead kicker="The story" id="story-h" title="Why ramya ai exists" />
              <div className="px-prose" data-stagger>
                <p className="px-lead">
                  Agentic AI arrived priced like a luxury. Students lose access mid-assignment, freelancers run out of credits before the client work is done, and people everywhere get rate-limited at the worst moment.
                </p>
                <p>
                  Most of what people ask an AI is routine, and a laptop can do that part for free. So we started with the engine: raminfer runs open models on ordinary hardware, faster than llama.cpp on the same machine.
                </p>
                <p>
                  ramharness builds on it. It is the agent that does the work, with any model, local or cloud, inside a sandbox, and it writes down every step so nothing is hidden from you.
                </p>
              </div>
            </div>
            <div className="px-worldframe px-frame px-frame--night" data-reveal>
              <Image
                src="/art/hero-world.webp"
                alt="A pixel art traveller with a laptop and a small green-and-white robot overlooking a tower across the water under a full moon"
                fill
                sizes="(max-width: 900px) 100vw, 560px"
              />
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="road-h">
          <div className="px-wrap">
            <SectionHead kicker="The road so far" id="road-h" title="Built one release at a time" />
            <ol className="px-road" data-stagger>
              {TIMELINE.map((t) => (
                <li key={t.what} className={t.done ? "is-done" : ""}>
                  <span className="px-road__dot" aria-hidden="true" />
                  <span className="px-road__when">{t.when}</span>
                  <b>{t.what}</b>
                  <span>{t.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-section px-dark" aria-labelledby="pr-h">
          <div className="px-wrap">
            <SectionHead kicker="What we hold to" id="pr-h" title="Three rules for everything we ship" center />
            <div className="px-cards" data-stagger>
              {PRINCIPLES.map((p) => (
                <article className="px-card px-card--grass" key={p.title} data-tilt="7">
                  <div className="px-card__in">
                    <span className="px-card__ico">
                      <PixelIcon name={p.icon} size={46} />
                    </span>
                    <h3 className="px-h3">{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                  <span className="px-card__glare" aria-hidden="true" />
                </article>
              ))}
            </div>
            <div className="px-row px-row--center" style={{ marginTop: 40 }}>
              <a className="px-btn px-btn--moss" href={HARNESS_SETUP}>
                Download ramharness
              </a>
              <a className="px-btn px-btn--light" href={RELEASES}>
                Download raminfer
              </a>
              <Link className="px-btn px-btn--sea" href="/contact">
                Contact
              </Link>
            </div>
          </div>
        </section>
      </main>
      <PixelFooter title="Try both open betas" line="raminfer for local speed. ramharness for agentic power." />
    </>
  );
}
