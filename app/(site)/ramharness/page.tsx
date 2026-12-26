import type { Metadata } from "next";
import Link from "next/link";
import {
  HARNESS_GITHUB,
  HARNESS_GUIDE,
  HARNESS_NOTES,
  HARNESS_VERSION,
} from "@/components/site/chrome";
import { GetApp } from "@/components/pixel/get-app";
import { PageHero, PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon } from "@/components/pixel/pixel-icon";
import { SectionHead } from "@/components/pixel/ui";
import { ShotTabs } from "@/components/pixel/shots";
import { COMPARE, COMPARE_COLS, HARNESS_COMMANDS, HARNESS_FEATURES, LAYERS, MEASURED, PROVIDERS } from "@/components/pixel/content";

/*
  the ramharness page: the app playing out a task, the three ways in, what is in the box, the
  sandbox, the providers, how it is built, how it compares, and how to install it.
*/

export const metadata: Metadata = {
  title: "ramharness: an open agent harness for any model",
  description:
    "An open agent harness for coding and knowledge work: any model, local or cloud, in a sandbox, with a session log you can replay. Desktop app, CLI and VS Code extension, free for Windows, macOS and Linux.",
  alternates: { canonical: "/ramharness" },
  openGraph: {
    title: "ramharness: an open agent harness for any model",
    description: "Any model, local or cloud, in a sandbox, with a session log you can replay. Desktop app, CLI and VS Code extension.",
    url: "/ramharness",
  },
};

const WAYS: { icon: "window" | "term" | "plug"; name: string; tag: string; items: React.ReactNode[] }[] = [
  {
    icon: "window",
    name: "Desktop app",
    tag: "Windows, macOS, Linux",
    items: [
      "Projects and chats, with tool steps and diffs",
      "Approvals, plan mode and undo",
      "Files, changes and tasks beside the chat; Ctrl+K palette",
      "Every model from every provider in one searchable window; each keeps its own settings",
      "A page for plugins, connectors and skills, with a catalogue to search",
      "Your ChatGPT Plus or Pro plan, with no key",
      "Your own providers; keys stay in your system's own key store",
      "Signed updates that wait until no turn is running",
    ],
  },
  {
    icon: "term",
    name: "CLI",
    tag: "terminal",
    items: [
      <><code>ramharness chat</code> for the terminal UI</>,
      "Each tool call as one block, with a red and green diff",
      <><code>run --json</code> streams events for scripts and CI</>,
      "Type while it works to steer; Esc interrupts",
      <><code>ramharness update</code> installs the newest release, checksum first</>,
    ],
  },
  {
    icon: "plug",
    name: "VS Code",
    tag: ".vsix",
    items: [
      "A sidebar chat beside your code",
      "Sees the active file and your selection",
      "Edits open in the diff view; undo a turn's changes",
      <>Install with <code>code --install-extension</code>; it offers new versions</>,
    ],
  },
];

export default function RamharnessPage() {
  return (
    <>
      <PixelNav current="ramharness" leaves />
      <main id="main">
        <PageHero
          title="An open agent harness"
          accent="for any model."
          lead={
            <>
              For coding and knowledge work. <b>Any model, local or cloud, in a sandbox, with a session log you can replay.</b> Desktop app, CLI and VS Code extension, for Windows, macOS and Linux.
            </>
          }
          morph="lock,log,route"
        >
          <div className="px-row" data-fx="rise">
            <GetApp />
            <a className="px-btn px-btn--light px-btn--lg" href={HARNESS_GITHUB}>
              Source on GitHub
            </a>
          </div>
          <p className="px-hero__note" data-fx="rise">
            <span>Free, for Windows, macOS and Linux</span>
            <a href={HARNESS_NOTES}>What is new in {HARNESS_VERSION.slice(1)}</a>
          </p>
        </PageHero>

        {/* ---------------- three ways in ---------------- */}
        <section className="px-section px-tint" aria-labelledby="ways-h">
          <div className="px-wrap">
            <SectionHead id="ways-h" title="Three ways" accent="to work with it." lead="The desktop app, the terminal and VS Code all talk to the same engine, with the same sessions." />
            <div data-fx="rise" style={{ marginBottom: 64 }}>
              <ShotTabs />
            </div>
            <div className="px-cards" data-stagger>
              {WAYS.map((w) => (
                <article className="px-card px-frame" key={w.name} data-fx="rise">
                  <span className="px-card__ico">
                    <PixelIcon name={w.icon} size={34} />
                  </span>
                  <h3 className="px-h3">{w.name}</h3>
                  <ul className="px-ticks">
                    {w.items.map((it, i) => (
                      <li key={i}>{it}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- features ---------------- */}
        <section className="px-section" aria-labelledby="feat-h">
          <div className="px-wrap">
            <SectionHead
                id="feat-h"
                title="The full agent"
                accent="tool kit."
                lead="Plus git worktrees, background commands with live output, scheduled prompts, web fetch and search, images, computer use on Windows, Mac and Linux (X11), language servers, and document skills for Word, Excel, PowerPoint and PDF."
              />
            <div className="px-cards" data-stagger>
              {HARNESS_FEATURES.map((f) => (
                <div className="px-open" key={f.title} data-fx="rise">
                  <PixelIcon name={f.icon} size={40} />
                  <h3 className="px-h3">{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- safety ---------------- */}
        <section className="px-section px-dark" id="safety" aria-labelledby="safety-h">
          <div className="px-wrap px-split">
            <div>
              <SectionHead
                tone="light"
                id="safety-h"
                title="Commands run"
                accent="in a sandbox."
                lead="The operating system enforces it, on Windows 11 too. Windows 10 has no sandbox yet. Commands have no network until you allow it, and permissions use Claude Code's rule syntax. Full access turns the sandbox off, for the chats where you choose it."
              />
              <ul className="px-feats" data-stagger>
                {[
                  ["window", "Windows 11", "MXC"],
                  ["term", "Linux", "bubblewrap"],
                  ["lock", "macOS", "Seatbelt"],
                ].map(([i, t, b]) => (
                  <li className="px-feat px-frame" key={t} data-fx="rise">
                    <span className="px-feat__ico">
                      <PixelIcon name={i as "window"} size={28} />
                    </span>
                    <span>
                      <b>{t}</b>
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-perm px-frame px-frame--dark" data-fx="rise" aria-label="Permission modes, from safest to most open">
              <p className="px-perm__title">You choose how much it may do</p>
              <div className="px-perm__lvl">
                <PixelIcon name="scroll" size={26} />
                <span>
                  <b>Read only</b>looks, never touches
                </span>
              </div>
              <div className="px-perm__lvl is-on">
                <PixelIcon name="pick" size={26} />
                <span>
                  <b>Workspace</b>edits inside the project
                </span>
              </div>
              <div className="px-perm__lvl ">
                <PixelIcon name="bolt" size={26} />
                <span>
                  <b>Full access</b>no sandbox, only when you mean it
                </span>
              </div>
              <div className="px-perm__net">
                Network for commands: off until you allow it
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- providers ---------------- */}
        <section className="px-section" aria-labelledby="prov-h">
          <div className="px-wrap">
            <SectionHead
                id="prov-h"
                title="Local or cloud,"
                accent="behind one interface."
                lead={
                  <>
                    Pick with <code>--provider</code>, or add your own OpenAI-compatible server with <code>ramharness providers add</code>. Chain fallbacks for outages with <code>--fallback</code>, and escalate a struggling turn with <code>--escalate-to</code>.
                  </>
                }
              />
            <div className="px-prov" data-stagger>
              {PROVIDERS.map((p) => (
                <div className="px-prov__row" key={p.id} data-fx="rise">
                  <span className="px-prov__id">{p.id}</span>
                  <span className={`px-tag${p.local ? " px-tag--moss" : ""}`}>{p.local ? "local" : "cloud"}</span>
                  <code className="px-prov__key">{p.key}</code>
                  <span className="px-prov__model">{p.model}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- architecture ---------------- */}
        <section className="px-section px-tint" aria-labelledby="arch-h">
          <div className="px-wrap px-split">
            <div>
              <SectionHead
                id="arch-h"
                title="One engine,"
                accent="written in Rust."
                lead="Each capability is a definition with providers and consumers, so any part can be swapped. The engine began as a fork of OpenAI's Codex CLI and is now its own code, under the Apache-2.0 license."
              />
              <ul className="px-ticks px-ticks--lg" data-stagger>
                <li data-fx="rise">Over 1,000 tests, plus live runs against Gemini and NVIDIA NIM before a feature is marked done</li>
                <li data-fx="rise">Benchmarked against OpenCode and Claude Code, on the same model and tasks</li>
                <li data-fx="rise">
                  <code>evolve</code> tunes the harness for each model and keeps only changes that score better
                </li>
              </ul>
            </div>
            <div className="px-stack" data-stagger aria-label="The layers of ramharness, from the clients down to the sandbox">
              {LAYERS.map((l) => (
                <div className="px-stack__l" key={l.name}>
                  <b>{l.name}</b>
                  {l.body}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- measured ---------------- */}
        <section className="px-section" id="measured" aria-labelledby="meas-h">
          <div className="px-wrap">
            <SectionHead
              id="meas-h"
              title="The same work,"
              accent="with fewer tokens."
              lead={
                <>
                  Every harness got the same model, settings and files. The bugs (26 harder ones, once each, with v0.6.2; 20 others, three runs each, with v0.6.1) and the texts ran on Nemotron 3.5 Super, the everyday tasks on four models; texts and everyday tasks with v0.6.0. One run of Claude Code took 28.1 M of its 76.2 M tokens. It compares harnesses, so it does not show how Claude Code does with Claude, and one task more or less is luck.{" "}
                  <a className="px-link" href={`${HARNESS_GITHUB}/blob/main/docs/benchmarks.md`}>
                    All numbers, and where we do not lead
                  </a>
                </>
              }
            />
            <div className="px-table-wrap px-frame" data-fx="rise">
              <table className="px-table px-table--tight">
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="px-sr">Measure</span>
                    </th>
                    <th scope="col" className="is-us">ramharness</th>
                    <th scope="col">OpenCode 2.6.7</th>
                    <th scope="col">Claude Code 2.1.358</th>
                  </tr>
                </thead>
                <tbody>
                  {MEASURED.map((r) => (
                    <tr key={r.row}>
                      <th scope="row">{r.row}</th>
                      {r.cells.map((c, i) => (
                        <td key={i} className={i === 0 ? "is-us" : ""}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ---------------- compare ---------------- */}
        <section className="px-section px-tint" aria-labelledby="cmp-h">
          <div className="px-wrap">
            <SectionHead
              id="cmp-h"
              title="Where ramharness"
              accent="stands."
              lead={
                <>
                  “—” means no such feature was found in that project&apos;s public documentation. Sources and dates are in{" "}
                  <a className="px-link" href={`${HARNESS_GITHUB}/blob/main/docs/comparison.md`}>
                    the full comparison
                  </a>
                  .
                </>
              }
            />
            <div className="px-table-wrap px-frame" data-fx="rise">
              <table className="px-table">
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="px-sr">Feature</span>
                    </th>
                    {COMPARE_COLS.map((c, i) => (
                      <th scope="col" key={c} className={i === 0 ? "is-us" : ""}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((r) => (
                    <tr key={r.row}>
                      <th scope="row">{r.row}</th>
                      {r.cells.map((c, i) => (
                        <td key={i} className={i === 0 ? "is-us" : ""}>
                          {c === "yes" ? <span className="px-yes">✓ Yes</span> : c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ---------------- install ---------------- */}
        <section className="px-section px-dark" id="install" aria-labelledby="install-h">
          <div className="px-wrap">
            <SectionHead id="install-h" title="Pick a model," accent="and start." lead="Install the app, then use it from its window or from any terminal." />
            <div className="px-split px-split--top">
              <div data-fx="rise">
                <h3 className="px-sr">Pick a model and start</h3>
                <div className="px-code">
                  <pre id="quick">{`# Local, with raminfer serving a model on 127.0.0.1:8080
ramharness chat --provider raminfer

# Cloud
$env:GEMINI_API_KEY = "..."
ramharness chat --provider gemini

# Your ChatGPT plan (Plus or Pro)
ramharness chatgpt login
ramharness chat --provider chatgpt

# One prompt, for scripts and CI
ramharness run "list the TODOs in src/" --provider nim --json`}</pre>
                  <button className="px-copy" type="button" data-copy="quick">
                    Copy
                  </button>
                </div>
                <p className="px-small" style={{ marginTop: 14 }}>
                  Then run <code>ramharness doctor</code> to check the sandbox, shells and keys. No local model yet? <Link className="px-link" href="/raminfer">Get raminfer</Link>.
                </p>
              </div>
              <dl className="px-cmds" data-stagger>
                {HARNESS_COMMANDS.map(([c, d]) => (
                  <div key={c} data-fx="rise">
                    <dt>
                      <code>{c}</code>
                    </dt>
                    <dd>{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="px-row">
              <Link className="px-btn px-btn--light" href="/download">
                All downloads
              </Link>
              <a className="px-btn px-btn--light" href={HARNESS_GUIDE}>
                Read the user guide
              </a>
            </div>
          </div>
        </section>
      </main>
      <PixelFooter title="Give your model a safe place to work." line="ramharness runs any model, local or cloud, in a sandbox, and logs every step it takes." />
    </>
  );
}
