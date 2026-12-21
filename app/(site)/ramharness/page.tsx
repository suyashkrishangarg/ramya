import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  HARNESS_GITHUB,
  HARNESS_GUIDE,
  HARNESS_RELEASES,
  HARNESS_SETUP,
  HARNESS_VERSION,
} from "@/components/site/chrome";
import { PageHero, PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon } from "@/components/pixel/pixel-icon";
import { HarnessApp, Morph, SectionHead, Terminal } from "@/components/pixel/ui";
import { COMPARE, COMPARE_COLS, HARNESS_COMMANDS, HARNESS_FEATURES, LAYERS, PROVIDERS } from "@/components/pixel/content";

/*
  the ramharness page: the app playing out a task, the three ways in, what is in the box, the
  sandbox, the providers, how it is built, how it compares, and how to install it.
*/

export const metadata: Metadata = {
  title: "ramharness: an open agent harness for any model",
  description:
    "An open agent harness for coding and knowledge work: any model, local or cloud, in a sandbox, with a session log you can replay. Desktop app, CLI and VS Code extension, free for Windows.",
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
    tag: `new in ${HARNESS_VERSION}`,
    items: [
      "Projects and chats, with tool steps and diffs",
      "Approvals, plan mode and undo",
      "Files, changes and tasks beside the chat; Ctrl+K palette",
      "API keys kept in Windows Credential Manager",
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
    ],
  },
  {
    icon: "plug",
    name: "VS Code",
    tag: ".vsix",
    items: [
      "A sidebar chat beside your code",
      "Sees the active file and your selection",
      "Inline diffs you accept or reject",
      <>Install with <code>code --install-extension</code></>,
    ],
  },
];

export default function RamharnessPage() {
  return (
    <>
      <PixelNav current="ramharness" />
      <main id="main">
        <PageHero
          kicker={`ramharness ${HARNESS_VERSION} · free beta`}
          title="An open agent harness"
          accent="for any model."
          lead={
            <>
              For coding and knowledge work. <b>Any model, local or cloud, in a sandbox, with a session log you can replay.</b> Desktop app, CLI and VS Code extension, from one Windows installer.
            </>
          }
          morph="lock,log,route"
        >
          <div className="px-row" data-fx="rise">
            <a className="px-btn px-btn--lg" href={HARNESS_SETUP}>
              Download for Windows <span className="px-arr">→</span>
            </a>
            <a className="px-btn px-btn--light px-btn--lg" href={HARNESS_GITHUB}>
              Source on GitHub
            </a>
          </div>
          <p className="px-hero__note" data-fx="rise">
            <span>Windows 10 and 11 installer · CLI builds on Linux and macOS</span>
          </p>
        </PageHero>

        {/* ---------------- the app ---------------- */}
        <section className="px-section px-agent" aria-labelledby="app-h">
          <div className="px-wrap">
            <SectionHead
              center
              kicker="Watch a task"
              id="app-h"
              title="It asks before it acts,"
              accent="and remembers everything."
              lead="Read, edit, ask, run, report. Every step is written to a durable log, so a crash never re-runs a tool and any change can be rewound."
            />
            <HarnessApp />
          </div>
        </section>

        {/* ---------------- three ways in ---------------- */}
        <section className="px-section px-tint" aria-labelledby="ways-h">
          <div className="px-wrap">
            <div className="px-head-row">
              <SectionHead kicker="One engine" id="ways-h" title="Three ways" accent="to work with it." lead="The desktop app, the terminal and VS Code all talk to the same engine, with the same sessions." />
              <Morph shape="term" tone="sea" />
            </div>
            <div className="px-cards" data-stagger>
              {WAYS.map((w) => (
                <article className="px-card px-frame" key={w.name} data-fx="dissolve" data-tilt="6">
                  <span className="px-card__ico">
                    <PixelIcon name={w.icon} size={34} />
                  </span>
                  <span className="px-tag px-tag--moss" style={{ alignSelf: "flex-start", marginBottom: 10 }}>
                    {w.tag}
                  </span>
                  <h3 className="px-h3">{w.name}</h3>
                  <ul className="px-ticks">
                    {w.items.map((it, i) => (
                      <li key={i}>{it}</li>
                    ))}
                  </ul>
                  <span className="px-card__glare" aria-hidden="true" />
                </article>
              ))}
            </div>
            <Terminal
              className="px-agent__cli"
              title="ramharness chat"
              meta="PowerShell"
              label="A terminal running ramharness with the Gemini provider: it lists files, plans, and finishes with a summary line"
              lines={[
                { kind: "cmd", text: "ramharness chat --provider gemini" },
                { kind: "out", text: "› add retry with backoff to fetch()", dim: true },
                { kind: "tool", name: "Grep", text: "fn fetch  · 3 files" },
                { kind: "tool", name: "Edit", text: "src/net.rs  +18 −2" },
                { kind: "tool", name: "Bash", text: "cargo test net::  ok" },
                { kind: "ok", text: "✓ Worked 21s · checkpoint saved" },
              ]}
            />
          </div>
        </section>

        {/* ---------------- features ---------------- */}
        <section className="px-section" aria-labelledby="feat-h">
          <div className="px-wrap">
            <div className="px-head-row">
              <SectionHead
                kicker="What's in the box"
                id="feat-h"
                title="The full agent"
                accent="tool kit."
                lead="Plus git worktrees, background commands with live output, scheduled prompts, web fetch and search, images, computer use, language servers, and document skills for Word, Excel, PowerPoint and PDF."
              />
              <Morph shape="heart" tone="moss" />
            </div>
            <div className="px-cards" data-stagger>
              {HARNESS_FEATURES.map((f) => (
                <div className="px-card px-frame" key={f.title} data-fx="rise" data-tilt="6">
                  <span className="px-card__ico">
                    <PixelIcon name={f.icon} size={32} />
                  </span>
                  <h3 className="px-h3">{f.title}</h3>
                  <p>{f.body}</p>
                  <span className="px-card__glare" aria-hidden="true" />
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
                kicker="Safe by default"
                id="safety-h"
                title="Every command runs"
                accent="in a sandbox."
                lead="The operating system enforces it, on Windows too. The network is off until you allow it, and permissions use Claude Code's rule syntax."
              />
              <ul className="px-feats" data-stagger>
                {[
                  ["window", "Windows", "MXC and AppContainer"],
                  ["term", "Linux", "bubblewrap"],
                  ["lock", "macOS", "Seatbelt"],
                ].map(([i, t, b]) => (
                  <li className="px-feat px-frame" key={t} data-fx="pop">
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
            <div className="px-perm px-frame px-frame--dark" data-fx="dissolve" aria-label="Permission modes, from safest to most open">
              <p className="px-perm__title">--permission-mode</p>
              <div className="px-perm__lvl">
                <PixelIcon name="scroll" size={26} />
                <span>
                  <b>read-only</b>looks, never touches
                </span>
              </div>
              <div className="px-perm__lvl is-on">
                <PixelIcon name="pick" size={26} />
                <span>
                  <b>workspace-write</b>edits inside the project
                </span>
              </div>
              <div className="px-perm__lvl px-perm__lvl--danger">
                <PixelIcon name="bolt" size={26} />
                <span>
                  <b>danger-full-access</b>only when you mean it
                </span>
              </div>
              <div className="px-perm__net">
                <span>Network</span>
                <span className="px-switch" aria-hidden="true">
                  <i />
                </span>
                <span>off · --allow-network</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- providers ---------------- */}
        <section className="px-section" aria-labelledby="prov-h">
          <div className="px-wrap">
            <div className="px-head-row">
              <SectionHead
                kicker="Any model"
                id="prov-h"
                title="Local or cloud,"
                accent="behind one interface."
                lead={
                  <>
                    Pick with <code>--provider</code>. Chain fallbacks for outages with <code>--fallback</code>, and escalate a struggling turn with <code>--escalate-to</code>.
                  </>
                }
              />
              <Morph shape="route" tone="sea" />
            </div>
            <div className="px-prov" data-stagger>
              {PROVIDERS.map((p) => (
                <div className={`px-prov__row px-frame${p.local ? " px-frame--moss" : ""}`} key={p.id} data-fx="rise">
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
                kicker="How it is built"
                id="arch-h"
                title="A seam kernel,"
                accent="written in Rust."
                lead="Each capability is a definition with providers and consumers, so any part can be swapped. The engine is a refactored fork of OpenAI's Codex CLI and keeps its Apache-2.0 license."
              />
              <ul className="px-ticks px-ticks--lg" data-stagger>
                <li data-fx="rise">833 tests, plus live runs against Gemini and NVIDIA NIM before a feature is marked done</li>
                <li data-fx="rise">The Harness Lab benchmarks it against Codex and Claude Code</li>
                <li data-fx="rise">
                  <code>evolve</code> tunes the harness for each model and keeps only changes that score better
                </li>
              </ul>
            </div>
            <div className="px-stack" data-stagger aria-label="The layers of ramharness, from the clients down to the sandbox">
              {LAYERS.map((l) => (
                <div className={`px-stack__l px-stack__l--${l.tone}`} key={l.name} data-fx="pop">
                  <span className="px-stack__slab" aria-hidden="true" />
                  <span className="px-stack__txt">
                    <b>{l.name}</b>
                    {l.body}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- compare ---------------- */}
        <section className="px-section" aria-labelledby="cmp-h">
          <div className="px-wrap">
            <SectionHead
              kicker="How it compares"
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
            <div className="px-table-wrap px-frame" data-fx="dissolve">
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
                          {c === "yes" ? <span className="px-yes">✓</span> : c}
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
            <SectionHead tone="light" kicker="Install" id="install-h" title="Running in" accent="a minute." />
            <div className="px-tabs" data-fx="rise">
              <input type="radio" name="inst" id="inst-a" defaultChecked />
              <input type="radio" name="inst" id="inst-b" />
              <input type="radio" name="inst" id="inst-c" />
              <div className="px-tabs__bar" role="presentation">
                <label htmlFor="inst-a">Desktop + CLI</label>
                <label htmlFor="inst-b">CLI only</label>
                <label htmlFor="inst-c">From source</label>
              </div>
              <div className="px-tabs__panel px-frame px-frame--dark" data-tab="a">
                <p>
                  Download and run the installer. It installs for your user only (no admin rights) into <code>%LOCALAPPDATA%\ramharness</code>, adds a Start menu entry and puts <code>ramharness</code> on your PATH. Uninstall from Settings → Apps.
                </p>
                <a className="px-btn px-btn--moss" href={HARNESS_SETUP}>
                  ramharness-setup-x64.exe
                </a>
                <p className="px-small">Not code-signed yet: if SmartScreen asks, choose More info, then Run anyway.</p>
              </div>
              <div className="px-tabs__panel px-frame px-frame--dark" data-tab="b">
                <p>For servers and CI. The script checks the download&apos;s SHA-256 and puts ramharness.exe on your PATH.</p>
                <div className="px-code">
                  <pre id="inst-cli">{`gh release download --repo suyashkrishangarg/ramharness --pattern install.ps1 --dir $env:TEMP --clobber
powershell -NoProfile -ExecutionPolicy Bypass -File "$env:TEMP\\install.ps1"`}</pre>
                  <button className="px-copy" type="button" data-copy="inst-cli">
                    Copy
                  </button>
                </div>
                <p className="px-small">
                  Or unzip the windows-x64 zip from <a href={HARNESS_RELEASES}>the latest release</a> yourself.
                </p>
              </div>
              <div className="px-tabs__panel px-frame px-frame--dark" data-tab="c">
                <p>Needs Rust (the toolchain is pinned in the repo); on Windows, also the MSVC build tools. Works on Linux and macOS.</p>
                <div className="px-code">
                  <pre id="inst-src">{`git clone https://github.com/suyashkrishangarg/ramharness.git
cd ramharness/engine
cargo build --release -p ramharness-cli`}</pre>
                  <button className="px-copy" type="button" data-copy="inst-src">
                    Copy
                  </button>
                </div>
              </div>
            </div>

            <div className="px-split px-split--top" style={{ marginTop: 64 } as CSSProperties}>
              <div data-fx="rise">
                <h3 className="px-h3">Pick a model and start</h3>
                <div className="px-code">
                  <pre id="quick">{`# Local, with raminfer serving a model on 127.0.0.1:8080
ramharness chat --provider raminfer

# Cloud
$env:GEMINI_API_KEY = "..."
ramharness chat --provider gemini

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
            <p className="px-row px-row--center">
              <a className="px-btn px-btn--light" href={HARNESS_GUIDE}>
                Read the user guide
              </a>
            </p>
          </div>
        </section>
      </main>
      <PixelFooter title="Give your model a safe place to work." line="ramharness runs any model, local or cloud, in a sandbox, and logs every step it takes." />
    </>
  );
}
