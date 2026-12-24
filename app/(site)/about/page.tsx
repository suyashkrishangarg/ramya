import type { Metadata } from "next";
import Link from "next/link";
import { HARNESS_SETUP, RELEASES } from "@/components/site/chrome";
import { PageHero, PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon, type IconName } from "@/components/pixel/pixel-icon";
import { Morph, SectionHead, Vista } from "@/components/pixel/ui";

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

const TIMELINE: { when: string; what: string; body: string; done: boolean }[] = [
  { when: "Dec 2026", what: "raminfer v0.1.1", body: "The engine, in open beta for Windows and Linux.", done: true },
  { when: "Dec 2026", what: "ramharness v0.3.0", body: "The agent harness: desktop app, CLI, VS Code extension and a one-click installer.", done: true },
  { when: "Dec 2026", what: "ramharness v0.3.1", body: "One calm look across the desktop app, the terminal and VS Code, the same as this site.", done: true },
  { when: "Dec 2026", what: "ramharness v0.3.2", body: "The command line on Linux and macOS, a browser the agent can use, and undo in VS Code.", done: true },
  { when: "Dec 2026", what: "ramharness v0.3.3", body: "Updates itself: the desktop app, the command line and the VS Code extension each check for a new version.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.0", body: "Your own model providers, a simpler model picker, every thinking effort level, and plugins from a repository or folder.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.1", body: "The desktop app on a Mac and on Linux, formatted replies in VS Code, and a new app icon.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.2", body: "Use the ChatGPT Plus or Pro plan you already pay for, with no API key.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.3", body: "A clearer model picker, a page for plugins, and finished work that folds into one line.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.4", body: "Faster edits and search, longer chats that cost less, and several API keys for one provider.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.5", body: "The agent looks again when a test still fails, and the Library shows pictures of what you made.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.6", body: "Approvals show the change itself, and the agent is asked to run the tests when it changed code and did not.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.7", body: "A dropped connection no longer ends a turn, and you can see and write to the agent's teammates.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.8", body: "The agent keeps what it has read for longer, and sees a bug happen before it changes code.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.9", body: "The agent notices when it goes round in circles, skills can be used from the app, and the VS Code panel is rebuilt.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.10 to v0.4.12", body: "Provider keys are saved once for the app, the terminal and VS Code, and the agent remembers its own thinking during a task.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.13 and v0.4.14", body: "Web search finds pages reliably again without a key, and PDFs and pages that need JavaScript can be read.", done: true },
  { when: "Dec 2026", what: "ramharness v0.4.15", body: "The agent finishes a reply that was cut off, lets slow commands go on in the background, and searches the web without asking.", done: true },
  { when: "Next", what: "Ramya Flow", body: "Video and animation from a written description. Idea stage.", done: false },
];

export default function AboutPage() {
  return (
    <>
      <PixelNav current="about" />
      <main id="main">
        <PageHero
          kicker="About us"
          title="A small AI company"
          accent="in India."
          lead="ramya ai makes AI cheap enough to use every day: fast models on the computer you already own, and an open agent that puts them to work."
          morph="cat,cup,heart"
        >
          <dl className="px-facts" data-stagger>
            {[
              ["Founded in", "India"],
              ["Shipping", "raminfer · ramharness"],
              ["Next", "Ramya Flow"],
              ["Source", "Open, on GitHub"],
            ].map(([t, d]) => (
              <div className="px-frame" key={t} data-fx="pop">
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </PageHero>

        <section className="px-section px-tint" aria-labelledby="story-h">
          <div className="px-wrap px-split px-split--top">
            <div>
              <SectionHead kicker="The story" id="story-h" title="Why ramya ai" accent="exists." />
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
            <div className="px-card px-frame px-picture" data-fx="dissolve" data-tilt="4">
              <Vista scene="dusk" />
              <span className="px-card__glare" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="road-h">
          <div className="px-wrap">
            <div className="px-head-row">
              <SectionHead kicker="The road so far" id="road-h" title="One release" accent="at a time." />
              <Morph shape="arrow" tone="moss" />
            </div>
            <ol className="px-road" data-stagger>
              {TIMELINE.map((t) => (
                <li key={t.what} className={t.done ? "is-done" : ""} data-fx="rise">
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
            <SectionHead tone="light" kicker="What we hold to" id="pr-h" title="Three rules for" accent="everything we ship." center />
            <div className="px-cards" data-stagger>
              {PRINCIPLES.map((p) => (
                <article className="px-card px-frame" key={p.title} data-fx="dissolve" data-tilt="6">
                  <span className="px-card__ico">
                    <PixelIcon name={p.icon} size={34} />
                  </span>
                  <h3 className="px-h3">{p.title}</h3>
                  <p>{p.body}</p>
                  <span className="px-card__glare" aria-hidden="true" />
                </article>
              ))}
            </div>
            <div className="px-row px-row--center" style={{ marginTop: 48 }}>
              <a className="px-btn px-btn--moss" href={HARNESS_SETUP}>
                Download ramharness
              </a>
              <a className="px-btn px-btn--light" href={RELEASES}>
                Download raminfer
              </a>
              <Link className="px-btn px-btn--sea" href="/contact">
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <PixelFooter title="Try both betas." line="raminfer for the engine, ramharness for the agent. Free and open source." />
    </>
  );
}
