import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon, type IconName } from "@/components/pixel/pixel-icon";
import { SectionHead, Vista } from "@/components/pixel/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why ramya ai exists: AI cheap enough to use every day, on the computer you already own. Open-source tools, built in India.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES: { icon: IconName; title: string; body: string }[] = [
  { icon: "chip", title: "Keep the engine free", body: "raminfer costs nothing to download or run, and both tools are open source." },
  { icon: "lock", title: "Keep your files with you", body: "A local model never sends what you type anywhere. Only the steps you send to a cloud model leave the machine." },
  { icon: "heart", title: "Let you leave with everything", body: "Bring your own keys, read every step in the session log, and take your data with you." },
];

const MAKE: { icon: IconName; title: string; body: string }[] = [
  { icon: "window", title: "ramharness", body: "An agent for coding, research and documents, with any model, in a desktop app, the terminal and VS Code." },
  { icon: "chip", title: "raminfer", body: "An engine that runs models up to 40B on an ordinary laptop, faster than llama.cpp on the same machine." },
  { icon: "film", title: "Ramya Flow", body: "Next: video and animation from a written description. Still an idea, not a product yet." },
];

export default function AboutPage() {
  return (
    <>
      <PixelNav current="about" leaves />
      <main id="main">
        <PageHero
          title="AI for every day,"
          accent="made in India."
          lead="ramya ai makes AI cheap enough to use every day: fast models on the computer you already own, and an open agent that puts them to work."
          morph="cat,cup,heart"
        />

        <section className="px-section px-tint" aria-labelledby="story-h">
          <div className="px-wrap px-split px-split--top">
            <div>
              <SectionHead id="story-h" title="Why we started" />
              <div className="px-prose" data-stagger>
                <p className="px-lead" data-fx="rise">
                  Agentic AI arrived priced like a luxury. Students lose access mid-assignment, freelancers run out of credits before the client work is done, and people everywhere get rate-limited at the worst moment.
                </p>
                <p data-fx="rise">
                  A lot of that work fits on a laptop, if the engine is built for the laptop. So we started there: raminfer is designed from the bare-metal physics of ordinary hardware, and it is faster than llama.cpp on the same machine, with no silent loss of quality.
                </p>
                <p data-fx="rise">
                  ramharness builds on it. It is an open agent harness that works with any model, local or cloud, inside a sandbox, and it writes down every step so nothing is hidden from you.
                </p>
              </div>
            </div>
            <div className="px-card px-frame px-picture" data-fx="rise">
              <Vista scene="dusk" />
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="make-h">
          <div className="px-wrap">
            <SectionHead id="make-h" title="What we make" />
            <div className="px-cards">
              {MAKE.map((m) => (
                <div className="px-open" key={m.title}>
                  <PixelIcon name={m.icon} size={32} />
                  <h3 className="px-h3">{m.title}</h3>
                  <p>{m.body}</p>
                </div>
              ))}
            </div>
            <div className="px-row">
              <Link className="px-link" href="/changelog">
                Everything we have shipped →
              </Link>
            </div>
          </div>
        </section>

        <section className="px-section px-dark" aria-labelledby="pr-h">
          <div className="px-wrap">
            <SectionHead id="pr-h" title="Three rules" accent="for everything we ship." />
            <div className="px-cards" data-stagger>
              {PRINCIPLES.map((p) => (
                <div className="px-open" key={p.title} data-fx="rise">
                  <PixelIcon name={p.icon} size={32} />
                  <h3 className="px-h3">{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <PixelFooter title="See what we are making." line="Both products are free and open source." />
    </>
  );
}
