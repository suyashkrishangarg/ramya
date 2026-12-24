import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL, HARNESS_GITHUB, HARNESS_SIGNING } from "@/components/site/chrome";
import { PageTop, PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon, type IconName } from "@/components/pixel/pixel-icon";
import { SectionHead } from "@/components/pixel/ui";

export const metadata: Metadata = {
  title: "Security",
  description: "How ramharness keeps your files, keys and computer safe: a sandbox for commands, approvals, a full log, undo, and no telemetry.",
  alternates: { canonical: "/security" },
};

/* Every line is checked against the ramharness source and docs/platform-matrix.md; change them together. */
const PARTS: { icon: IconName; title: string; body: string }[] = [
  { icon: "lock", title: "A sandbox for commands", body: "The operating system itself limits what a command can reach: MXC on Windows 11, Seatbelt on macOS, Bubblewrap on Linux." },
  { icon: "plug", title: "No network by default", body: "Commands the agent runs cannot go online until you allow it. Web search is a separate tool, with its own permission." },
  { icon: "window", title: "You approve what matters", body: "Before a command runs or a file outside the project changes, you see it and decide: once, for this chat, or not at all." },
  { icon: "scroll", title: "A log of every step", body: "What the model saw, what it ran and what it changed is kept on your computer, and can be read or replayed." },
  { icon: "pick", title: "Undo", body: "Checkpoints are made as the agent works. Undo a turn and the files go back." },
  { icon: "heart", title: "Keys stay in your key store", body: "The desktop app saves API keys in your system's own key store. We never receive them." },
];

const LIMITS = [
  "Windows 10 has no sandbox yet. Approvals and undo still work there.",
  "Full access turns the sandbox off, for the chats where you choose it.",
  "With a cloud model, your messages and what the agent reads for them go to that provider. With raminfer or Ollama they stay on your computer.",
  "The installers are not signed by Microsoft's or Apple's process yet, so your system may ask before it opens them.",
];

export default function SecurityPage() {
  return (
    <>
      <PixelNav current="security" />
      <main id="main">
        <PageTop title="Security" lead="An agent that can run commands has to be held to account. This is how ramharness is built, and where its limits are." />
        <section className="px-section" aria-labelledby="how-h">
          <div className="px-wrap">
            <SectionHead id="how-h" title="Built in," accent="not bolted on." />
            <div className="px-cards">
              {PARTS.map((p) => (
                <div className="px-open" key={p.title}>
                  <PixelIcon name={p.icon} size={32} />
                  <h3 className="px-h3">{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="px-section px-tint" aria-labelledby="limits-h">
          <div className="px-wrap px-split px-split--top">
            <SectionHead id="limits-h" title="What to know" lead="No tool is safe in every setting. These are the limits today." />
            <ul className="px-faq">
              {LIMITS.map((l) => (
                <li key={l} className="px-stack__l">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="px-section" aria-labelledby="check-h">
          <div className="px-wrap px-split px-split--top">
            <SectionHead id="check-h" title="Check it," accent="or tell us." />
            <div className="px-prose">
              <p>
                All of the code is <a href={HARNESS_GITHUB}>open</a>. Updates to the desktop app are signed with our own key and refused if the signature does not match, and the install scripts check each download&apos;s SHA-256. Our <a href={HARNESS_SIGNING}>code signing policy</a> says who can make a release.
              </p>
              <p>
                Found a weakness? <a href={EMAIL}>Email us</a> before you publish it, with the steps to see it happen. We usually reply within two working days.
              </p>
              <p>
                What ramharness keeps, and what it sends to whom, is in the <Link href="/ramharness/privacy">privacy page</Link>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <PixelFooter title="Give your model a safe place to work." line="ramharness runs any model, local or cloud, and shows you every step." />
    </>
  );
}
