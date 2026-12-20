import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  HARNESS_GITHUB,
  HARNESS_GUIDE,
  HARNESS_RELEASES,
  HARNESS_SETUP,
  HARNESS_VERSION,
} from "@/components/site/chrome";
import { PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon } from "@/components/pixel/pixel-icon";
import { SectionHead } from "@/components/pixel/ui";
import { HarnessDesktop, HarnessCli } from "@/components/pixel/harness-desktop";
import { COMMANDS, COMPARE, COMPARE_COLS, HARNESS_FEATURES, PROVIDERS } from "@/components/pixel/content";

/*
  the ramharness page: what it is (desktop app, CLI, VS Code), an interactive day/night desk
  split contrasting local vs agent mode, what is in the box, OS sandbox safety, providers,
  Rust architecture, comparison table, and install tabs.
*/

export const metadata: Metadata = {
  title: "ramharness: an open agent harness for any model",
  description:
    "ramharness reads, edits and runs code with any model, local or cloud, in an OS sandbox, with a session log you can replay. Desktop app, CLI and VS Code extension. Free beta for Windows.",
  alternates: { canonical: "/ramharness" },
  openGraph: {
    title: "ramharness: an open agent harness for any model",
    description: "Desktop app, CLI and VS Code extension. Any model, local or cloud, in a sandbox. Free beta.",
    url: "/ramharness",
  },
};

const LAYERS: { name: string; sub: string; tone: string }[] = [
  { name: "chat · run · serve · SDKs", sub: "the ways in: terminal, desktop, VS Code, Python and TypeScript", tone: "bone" },
  { name: "ram-server", sub: "JSON-RPC, providers and routing", tone: "water" },
  { name: "ram-core", sub: "the session actor and the durable event log", tone: "sky" },
  { name: "ram-agent", sub: "the loop: context, hooks, skills, subagents, MCP, LSP", tone: "grass" },
  { name: "ram-tools · ram-policy · ram-sandbox", sub: "tools, permissions and the OS sandbox", tone: "stone" },
];

export default function HarnessPage() {
  return (
    <>
      <PixelNav current="ramharness" />
      <main id="main">
        {/* ---------------- hero ---------------- */}
        <section className="px-hero px-hero--page" data-hero aria-labelledby="hero-h">
          <canvas className="px-hero__glow" data-dither="6" aria-hidden="true" />
          <div className="px-wrap px-hero__grid">
            <div className="px-hero__text">
              <a className="px-pill px-frame" href={`${HARNESS_GITHUB}/releases/tag/${HARNESS_VERSION}`}>
                <span className="px-dot" aria-hidden="true" />
                {HARNESS_VERSION}: desktop app + one-click installer
                <span className="px-pill__go" aria-hidden="true">→</span>
              </a>
              <h1 className="px-h1" id="hero-h">
                <span className="px-h1__line">ramharness</span>
                <span className="px-h1__line px-h1__sub">
                  the agent for <span className="px-mark">any</span> model
                </span>
              </h1>
              <p className="px-lead">
                An open agent harness for coding and knowledge work. It reads, edits and runs code with local or cloud models, inside an operating-system sandbox, and keeps a session log you can replay.
              </p>
              <div className="px-row">
                <a className="px-btn px-btn--ink px-btn--lg" href={HARNESS_SETUP}>
                  <PixelIcon name="window" size={22} /> Download for Windows
                </a>
                <a className="px-btn px-btn--light px-btn--lg" href={HARNESS_GITHUB}>
                  View the source
                </a>
              </div>
              <p className="px-small px-muted" style={{ marginTop: 14 }}>Windows 10/11 x64 installer. On Linux and macOS, build the CLI from source.</p>
            </div>
            <div className="px-hero__stage px-hero__stage--app">
              <div className="px-3d" data-reveal>
                <HarnessDesktop className="px-3d__in" />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- three ways in ---------------- */}
        <section className="px-section px-tint" aria-labelledby="ways-h">
          <div className="px-wrap">
            <SectionHead
              kicker="One installer"
              id="ways-h"
              title="Three ways in, one engine underneath"
              lead="The installer gives you the desktop app and puts the ramharness command on your PATH. They share one engine, so a session started in one shows up in the other."
            />
            <div className="px-cards" data-stagger>
              <article className="px-card px-card--grass" data-tilt="7">
                <div className="px-card__in">
                  <div className="px-card__top">
                    <span className="px-card__ico">
                      <PixelIcon name="window" size={48} />
                    </span>
                    <span className="px-tag px-tag--new">new in {HARNESS_VERSION}</span>
                  </div>
                  <h3 className="px-h3">Desktop app</h3>
                  <ul className="px-ticks">
                    <li>Projects and chats, with tool steps and diffs</li>
                    <li>Approvals, plan mode with “Carry out this plan”, undo</li>
                    <li>Files, changes and tasks panel; Ctrl+K palette</li>
                    <li>Tables, forms and buttons inside answers</li>
                    <li>API keys kept in Windows Credential Manager</li>
                  </ul>
                </div>
                <span className="px-card__glare" aria-hidden="true" />
              </article>
              <article className="px-card px-card--water" data-tilt="7">
                <div className="px-card__in">
                  <div className="px-card__top">
                    <span className="px-card__ico">
                      <PixelIcon name="term" size={48} />
                    </span>
                    <span className="px-tag">terminal</span>
                  </div>
                  <h3 className="px-h3">CLI</h3>
                  <ul className="px-ticks">
                    <li>
                      <code>ramharness chat</code> for the terminal UI
                    </li>
                    <li>Each tool call as one block, with a red/green diff</li>
                    <li>
                      <code>run --json</code> streams NDJSON for scripts and CI
                    </li>
                    <li>Type while it works to steer; Esc interrupts</li>
                    <li>Ends each turn with a summary line</li>
                  </ul>
                </div>
                <span className="px-card__glare" aria-hidden="true" />
              </article>
              <article className="px-card px-card--stone" data-tilt="7">
                <div className="px-card__in">
                  <div className="px-card__top">
                    <span className="px-card__ico">
                      <PixelIcon name="plug" size={48} />
                    </span>
                    <span className="px-tag px-tag--stone">.vsix</span>
                  </div>
                  <h3 className="px-h3">VS Code</h3>
                  <ul className="px-ticks">
                    <li>A sidebar chat beside your code</li>
                    <li>Sees the active file and your selection</li>
                    <li>Inline diffs you can accept or reject</li>
                    <li>
                      Install with <code>code --install-extension</code>
                    </li>
                  </ul>
                </div>
                <span className="px-card__glare" aria-hidden="true" />
              </article>
            </div>
            <div className="px-cli-wrap" data-reveal>
              <HarnessCli />
            </div>
          </div>
        </section>

        {/* ---------------- interactive day/night desk lens ---------------- */}
        <section className="px-section" aria-labelledby="modes-h">
          <div className="px-wrap">
            <SectionHead
              center
              ornament
              kicker="Same desk · two gears"
              id="modes-h"
              title="Drag to shift from local day to agent night"
              lead="Routine reading, summaries and quick edits stay quiet and free on your laptop CPU. Flip into deep agent turns with sandboxed commands and cloud escalation whenever a task earns it."
            />
            <div
              className="px-peeksplit px-frame"
              data-split-frame
              data-no-burst
              style={{ "--split": "50%" } as React.CSSProperties}
              data-reveal
            >
              <Image
                src="/art/desk-neon.webp"
                alt="Starry midnight workspace representing deep autonomous ramharness turns"
                fill
                sizes="(max-width: 1200px) 100vw, 1120px"
                className="px-peeksplit__img"
              />
              <div className="px-peeksplit__top" aria-hidden="true">
                <Image
                  src="/art/desk-earth.webp"
                  alt=""
                  fill
                  sizes="(max-width: 1200px) 100vw, 1120px"
                  className="px-peeksplit__img"
                />
              </div>
              <span className="px-peeksplit__tag px-peeksplit__tag--l" aria-hidden="true">LOCAL · $0.00</span>
              <span className="px-peeksplit__tag px-peeksplit__tag--r" aria-hidden="true">AGENT · SANDBOX ON</span>
              <div className="px-peeksplit__line" aria-hidden="true">
                <span className="px-peeksplit__knob">⟨ ⟩</span>
              </div>
              <input
                type="range"
                min={6}
                max={94}
                defaultValue={50}
                className="px-peeksplit__range"
                data-split-range
                data-no-burst
                aria-label="Compare local daytime mode and autonomous night agent mode"
              />
            </div>
          </div>
        </section>

        {/* ---------------- features ---------------- */}
        <section className="px-section px-tint" aria-labelledby="feat-h">
          <div className="px-wrap">
            <SectionHead kicker="What's in the box" id="feat-h" center title="The full agent tool kit" lead="Plus git worktrees, background commands with live output, scheduled prompts, web fetch and search, images, desktop computer use, language servers, and document skills for Word, Excel, PowerPoint and PDF." />
            <div className="px-cardgrid" data-stagger>
              {HARNESS_FEATURES.map((f) => (
                <div className="px-gcard px-frame" key={f.title} tabIndex={0} data-tilt="6">
                  <span className="px-gcard__ico">
                    <PixelIcon name={f.icon} size={34} />
                  </span>
                  <b>{f.title}</b>
                  <span>{f.body}</span>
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
                kicker="Safe by default"
                id="safety-h"
                title="Every command runs in a sandbox"
                lead="The operating system enforces it, on Windows as well. The network is off until you allow it, and permissions use Claude Code's rule syntax."
              />
              <ul className="px-feats" data-stagger>
                <li className="px-feat px-frame">
                  <span className="px-feat__ico">
                    <PixelIcon name="window" size={28} />
                  </span>
                  <span>
                    <b>Windows</b>MXC and AppContainer
                  </span>
                </li>
                <li className="px-feat px-frame">
                  <span className="px-feat__ico">
                    <PixelIcon name="term" size={28} />
                  </span>
                  <span>
                    <b>Linux</b>bubblewrap
                  </span>
                </li>
                <li className="px-feat px-frame">
                  <span className="px-feat__ico">
                    <PixelIcon name="lock" size={28} />
                  </span>
                  <span>
                    <b>macOS</b>Seatbelt
                  </span>
                </li>
              </ul>
            </div>
            <div className="px-perm" data-reveal aria-label="Permission modes, from safest to most open">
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
                <span className="px-muted">off · --allow-network</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- providers ---------------- */}
        <section className="px-section" aria-labelledby="prov-h">
          <div className="px-wrap">
            <SectionHead
              kicker="Any model"
              id="prov-h"
              title="Local or cloud, behind one interface"
              lead={
                <>
                  Pick with <code>--provider</code>. Chain fallbacks for outages with <code>--fallback</code>, and escalate a struggling turn with <code>--escalate-to</code>.
                </>
              }
            />
            <div className="px-prov" data-stagger>
              {PROVIDERS.map((p) => (
                <div className={`px-prov__row${p.local ? " is-local" : ""}`} key={p.id} data-tilt="3">
                  <span className="px-prov__id">
                    <PixelIcon name={p.local ? "chip" : "cloud"} size={24} />
                    {p.id}
                  </span>
                  <span className="px-prov__kind">{p.local ? "local" : "cloud"}</span>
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
                title="A seam kernel, written in Rust"
                lead="Each capability is a definition with providers and consumers, so any part can be swapped. The engine is a refactored fork of OpenAI's Codex CLI and keeps its Apache-2.0 license."
              />
              <ul className="px-ticks px-ticks--lg">
                <li>833 tests, plus live runs against Gemini and NVIDIA NIM before a feature is marked done</li>
                <li>The Harness Lab benchmarks it against Codex and Claude Code</li>
                <li>
                  <code>evolve</code> tunes the harness per model and keeps only changes that score better
                </li>
              </ul>
            </div>
            <div className="px-stack" data-scrub="1" aria-label="The layers of ramharness, from the clients down to the sandbox">
              {LAYERS.map((l, i) => (
                <div className={`px-stack__l px-stack__l--${l.tone}`} key={l.name} style={{ "--i": i } as React.CSSProperties}>
                  <span className="px-stack__slab" aria-hidden="true" />
                  <span className="px-stack__txt">
                    <b>{l.name}</b>
                    {l.sub}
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
              title="Where ramharness stands"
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
            <div className="px-table-wrap" data-reveal>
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
                        <td key={i} className={`${i === 0 ? "is-us" : ""}${c === "yes" ? " is-yes" : c === "—" ? " is-no" : ""}`}>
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
            <SectionHead kicker="Install" id="install-h" title="Get it running in a minute" />
            <div className="px-tabs" data-reveal>
              <input type="radio" name="inst" id="inst-a" defaultChecked />
              <input type="radio" name="inst" id="inst-b" />
              <input type="radio" name="inst" id="inst-c" />
              <div className="px-tabs__bar" role="presentation">
                <label htmlFor="inst-a" data-no-burst>
                  Desktop + CLI
                </label>
                <label htmlFor="inst-b" data-no-burst>
                  CLI only
                </label>
                <label htmlFor="inst-c" data-no-burst>
                  From source
                </label>
              </div>
              <div className="px-tabs__panel" data-tab="a">
                <p>
                  Download and run the installer. It installs for your user only (no admin rights) into <code>%LOCALAPPDATA%\ramharness</code>, adds a Start menu entry and puts <code>ramharness</code> on your PATH. Uninstall from Settings → Apps.
                </p>
                <a className="px-btn px-btn--moss" style={{ justifySelf: "start" }} href={HARNESS_SETUP}>
                  <PixelIcon name="window" size={20} /> ramharness-setup-x64.exe
                </a>
                <p className="px-small px-muted">Not code-signed yet: if SmartScreen asks, choose More info, then Run anyway.</p>
              </div>
              <div className="px-tabs__panel" data-tab="b">
                <p>For servers and CI. The script checks the download&apos;s SHA-256 and puts ramharness.exe on your PATH.</p>
                <div className="px-code">
                  <pre id="inst-cli">{`gh release download --repo suyashkrishangarg/ramharness --pattern install.ps1 --dir $env:TEMP --clobber
powershell -NoProfile -ExecutionPolicy Bypass -File "$env:TEMP\\install.ps1"`}</pre>
                  <button className="px-copy" type="button" data-copy="inst-cli" data-no-burst>
                    Copy
                  </button>
                </div>
                <p className="px-small px-muted">
                  Or unzip the windows-x64 zip from <a href={HARNESS_RELEASES}>the latest release</a> yourself.
                </p>
              </div>
              <div className="px-tabs__panel" data-tab="c">
                <p>Needs Rust (the toolchain is pinned in the repo); on Windows, also the MSVC build tools. Works on Linux and macOS.</p>
                <div className="px-code">
                  <pre id="inst-src">{`git clone https://github.com/suyashkrishangarg/ramharness.git
cd ramharness/engine
cargo build --release -p ramharness-cli`}</pre>
                  <button className="px-copy" type="button" data-copy="inst-src" data-no-burst>
                    Copy
                  </button>
                </div>
              </div>
            </div>

            <div className="px-split px-split--top px-quick">
              <div data-reveal>
                <h3 className="px-h3">Pick a model and start</h3>
                <div className="px-code">
                  <pre id="quick">{`# Local, with raminfer serving a model on 127.0.0.1:8080
ramharness chat --provider raminfer

# Cloud
$env:GEMINI_API_KEY = "..."
ramharness chat --provider gemini

# One prompt, for scripts and CI
ramharness run "list the TODOs in src/" --provider nim --json`}</pre>
                  <button className="px-copy" type="button" data-copy="quick" data-no-burst>
                    Copy
                  </button>
                </div>
                <p className="px-small px-muted">
                  Then run <code>ramharness doctor</code> to check the sandbox, shells and keys. No local model yet? <Link href="/#raminfer">Get raminfer</Link>.
                </p>
              </div>
              <dl className="px-cmds" data-stagger>
                {COMMANDS.map(([c, d]) => (
                  <div key={c}>
                    <dt>
                      <code>{c}</code>
                    </dt>
                    <dd>{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="px-row px-row--center">
              <a className="px-link" href={HARNESS_GUIDE}>
                Read the full user guide →
              </a>
            </p>
          </div>
        </section>
      </main>
      <PixelFooter title="Put an agent to work tonight" line="Free beta for Windows. Bring a local model or your own key." />
    </>
  );
}
