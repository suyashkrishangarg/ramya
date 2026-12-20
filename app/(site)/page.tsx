import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import {
  GITHUB,
  GUIDE,
  HARNESS_GITHUB,
  HARNESS_RELEASES,
  HARNESS_SETUP,
  HARNESS_VERSION,
  RAMINFER_VERSION,
  RELEASES,
} from "@/components/site/chrome";
import { PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon } from "@/components/pixel/pixel-icon";
import { Cloud, Ornament, Sparkle } from "@/components/pixel/sprites";
import { SectionHead, Terminal, XpBar } from "@/components/pixel/ui";
import { HarnessDesktop, HarnessCli } from "@/components/pixel/harness-desktop";
import { BENCH, FAQ, HARNESS_FEATURES, PROOF, RAMINFER_FEATURES } from "@/components/pixel/content";

/*
  the home page. A light, airy page with 2D pixel-game craft: a dithered glow behind a centred
  hero ringed by floating pixel cards, numbered product panels backed by illustrated worlds,
  health-bar benchmarks, the agent, three illustrated levels to a first run, how a task is routed,
  downloads, questions with the sprout guide, and a panoramic closing scene with a walking robot.
  Every moving part is driven by data attributes (components/pixel/fx.tsx).
*/

export const dynamic = "force-dynamic";

type HomeProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const RAMINFER_ZIP = `${GITHUB}/releases/latest/download/raminfer-windows-x64.zip`;
const RAMINFER_TAR = `${GITHUB}/releases/latest/download/raminfer-linux-x64.tar.gz`;

const WORKS_WITH = [
  "raminfer",
  "Ollama",
  "NVIDIA NIM",
  "Gemini",
  "OpenAI",
  "OpenRouter",
  "any OpenAI-compatible API",
  "VS Code",
  "MCP servers",
  "Claude Code skills",
  "Hugging Face models",
];

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;

  // safety net: if supabase's url configuration falls back to the wrong host, send the oauth code to
  // the real callback handler instead of showing a dead `/?code=…` page.
  const oauthCode = params.code;
  if (typeof oauthCode === "string" && oauthCode.length > 0) {
    const qs = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (key === "google" || key === "welcome") continue;
      if (Array.isArray(value)) value.forEach((v) => qs.append(key, v));
      else if (value !== undefined) qs.set(key, value);
    }
    redirect(`/auth/callback?${qs.toString()}`);
  }

  // google sign-up notices live on the signup page
  if (params.google === "unconfigured" || params.google === "error") {
    redirect(`/signup?google=${params.google}`);
  }

  const statement = "Routine AI work belongs on your PC";

  return (
    <>
      <PixelNav current="home" />
      <main id="main">
        {/* ---------------- hero ---------------- */}
        <section className="px-hero" data-hero aria-labelledby="hero-h">
          <canvas className="px-hero__glow" data-dither="6" aria-hidden="true" />
          <div className="px-hero__sky" aria-hidden="true">
            <Cloud className="px-cloud px-cloud--a" />
            <Cloud className="px-cloud px-cloud--b" />
            <Sparkle className="px-spark px-spark--a" scale={3} />
            <Sparkle className="px-spark px-spark--b" tone="moss" scale={2} />
            <Sparkle className="px-spark px-spark--c" scale={2} />
          </div>

          <div className="px-floats" aria-hidden="true">
            <div className="px-floaty px-frame px-frame--night" style={{ "--d": 1, "--rot": "-6deg", left: "4%", top: "16%" } as React.CSSProperties}>
              <p className="px-mini-term">
                <span className="px-c-sea">~</span> <span className="px-c-moss">&gt;</span> raminfer bench
                <br />
                Qwen3.5-4B prefill <b className="px-c-moss">84.2 t/s</b>
                <br />
                <span className="px-c-dim">i5-13420H · no GPU</span>
              </p>
            </div>
            <div className="px-floaty px-frame" style={{ "--d": 0.6, "--rot": "5deg", right: "5%", top: "13%" } as React.CSSProperties}>
              <p className="px-mini-ask">
                Run <code>cargo test</code>?
              </p>
              <span className="px-mini-btns">
                <i className="is-yes">Allow once</i>
                <i>Deny</i>
              </span>
            </div>
            <div className="px-floaty px-frame px-frame--moss" style={{ "--d": 0.4, "--rot": "-3deg", left: "8%", top: "57%" } as React.CSSProperties}>
              <p className="px-mini-stat">
                <b>4.8×</b> prefill vs llama.cpp
                <br />
                <span>35B MoE on 16 GB</span>
              </p>
            </div>
            <div className="px-floaty px-frame px-frame--sea" style={{ "--d": 0.8, "--rot": "4deg", right: "7%", top: "52%" } as React.CSSProperties}>
              <p className="px-mini-chip">
                <span className="px-dot" /> raminfer · Qwen3.5-4B
                <br />
                <span>local · nothing sent online</span>
              </p>
            </div>
            <div className="px-floaty px-frame px-frame--night" style={{ "--d": 0.5, "--rot": "3deg", left: "16%", bottom: "7%" } as React.CSSProperties}>
              <p className="px-mini-term">
                <span className="px-c-red">- unwrap()</span>
                <br />
                <span className="px-c-moss">+ let Some(name) = … else</span>
              </p>
            </div>
            <div className="px-floaty px-frame" style={{ "--d": 0.9, "--rot": "-5deg", right: "15%", bottom: "9%" } as React.CSSProperties}>
              <p className="px-mini-done">✓ Worked 9s · 32.5k tokens</p>
            </div>
          </div>

          <div className="px-wrap px-hero__in">
            <Ornament />
            <p className="px-kicker px-kicker--line">Local-first AI from India</p>
            <h1 className="px-h1" id="hero-h">
              <span className="px-h1__line">AI that runs on</span>
              <span className="px-h1__line px-h1__pix">the machine you own</span>
            </h1>
            <p className="px-lead">
              <b>raminfer</b> runs open models on an ordinary laptop. <b>ramharness</b> is the agent that puts them to work, and calls the cloud only for the hard steps.
            </p>
            <div className="px-row px-row--center">
              <a className="px-btn px-btn--ink px-btn--lg" href={HARNESS_SETUP}>
                Download ramharness
              </a>
              <a className="px-btn px-btn--light px-btn--lg" href="#raminfer">
                Meet raminfer
              </a>
            </div>
            <p className="px-hero__note">Free betas · Windows and Linux · open source</p>
          </div>
        </section>

        {/* ---------------- works with ---------------- */}
        <section className="px-works" aria-label="Works with">
          <p className="px-kicker">Works with the models and tools you already use</p>
          <div className="px-marquee">
            <div className="px-marquee__track">
              {[...WORKS_WITH, ...WORKS_WITH].map((m, i) => (
                <span key={i} aria-hidden={i >= WORKS_WITH.length || undefined}>
                  {m}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- products: numbered panels ---------------- */}
        <section className="px-section" id="products" aria-labelledby="products-h">
          <div className="px-wrap">
            <SectionHead
              kicker="The products"
              id="products-h"
              title="Two tools out now. One more on the way."
              lead="An engine that runs models at home, an agent that uses them, and a video tool still in the seed tray. Each works on its own."
            />
            <div className="px-acc" data-acc data-reveal>
              <article className="px-acc__item is-open" data-acc-item>
                <button className="px-acc__tab" type="button" data-acc-btn aria-expanded="true" data-no-burst>
                  <span className="px-acc__n">01</span>
                  <span className="px-acc__name">ramharness</span>
                </button>
                <div className="px-acc__body">
                  <div className="px-acc__text">
                    <span className="px-tag px-tag--new">new · {HARNESS_VERSION}</span>
                    <h3 className="px-h3">The agent harness</h3>
                    <p>Reads, edits and runs code with any model, local or cloud, inside an OS sandbox. Desktop app, CLI and VS Code extension, from one Windows installer.</p>
                    <div className="px-row">
                      <Link className="px-btn px-btn--ink" href="/ramharness">
                        Explore ramharness
                      </Link>
                    </div>
                  </div>
                  <div className="px-acc__art px-acc__art--scene">
                    <Image
                      className="px-acc__bg"
                      src="/art/world-ramharness.webp"
                      alt=""
                      fill
                      sizes="(max-width: 1080px) 100vw, 55vw"
                      aria-hidden="true"
                    />
                    <div className="px-acc__scrim px-acc__scrim--soft" aria-hidden="true" />
                    <HarnessDesktop className="px-acc__app" />
                  </div>
                </div>
              </article>
              <article className="px-acc__item" data-acc-item>
                <button className="px-acc__tab" type="button" data-acc-btn aria-expanded="false" data-no-burst>
                  <span className="px-acc__n">02</span>
                  <span className="px-acc__name">raminfer</span>
                </button>
                <div className="px-acc__body">
                  <div className="px-acc__text">
                    <span className="px-tag">open beta · {RAMINFER_VERSION}</span>
                    <h3 className="px-h3">The local engine</h3>
                    <p>Chat, apps and models on your own processor, free for Windows and Linux. Up to 35B parameters on 16 GB of RAM, faster than llama.cpp on the same laptop.</p>
                    <div className="px-row">
                      <a className="px-btn px-btn--ink" href="#raminfer">
                        Explore raminfer
                      </a>
                    </div>
                  </div>
                  <div className="px-acc__art px-acc__art--dark px-acc__art--scene">
                    <Image
                      className="px-acc__bg"
                      src="/art/world-raminfer.webp"
                      alt="Pixel art laptop workstation running a local green-crystal engine on mossy stone"
                      fill
                      sizes="(max-width: 1080px) 100vw, 55vw"
                    />
                    <div className="px-acc__scrim" aria-hidden="true" />
                    <div className="px-acc__hud">
                      <b>84.24 t/s</b>
                      <span>Qwen3.5-4B prefill on a laptop CPU</span>
                    </div>
                  </div>
                </div>
              </article>
              <article className="px-acc__item" data-acc-item>
                <button className="px-acc__tab" type="button" data-acc-btn aria-expanded="false" data-no-burst>
                  <span className="px-acc__n">03</span>
                  <span className="px-acc__name">Ramya Flow</span>
                </button>
                <div className="px-acc__body">
                  <div className="px-acc__text">
                    <span className="px-tag px-tag--stone">idea stage</span>
                    <h3 className="px-h3">Video from words</h3>
                    <p>Video and animation from a written description. Still a seed in the ground; people on the early access list hear first.</p>
                    <div className="px-row">
                      <Link className="px-btn px-btn--light" href="/signup">
                        Join the early access list
                      </Link>
                    </div>
                  </div>
                  <div className="px-acc__art px-acc__art--locked px-acc__art--scene">
                    <Image
                      className="px-acc__bg px-acc__bg--locked"
                      src="/art/world-flow.webp"
                      alt="Pixel art forest amphitheatre projecting light over a pond"
                      fill
                      sizes="(max-width: 1080px) 100vw, 55vw"
                    />
                    <div className="px-acc__scrim px-acc__scrim--locked" aria-hidden="true" />
                    <div className="px-acc__hud px-acc__hud--locked">
                      <span className="px-acc__lockpill">
                        <PixelIcon name="lock" size={16} /> Future level
                      </span>
                      <b>Locked</b>
                      <span>Early access list hears first</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ---------------- stats ---------------- */}
        <section className="px-stats" aria-label="In numbers">
          <div className="px-wrap px-stats__row">
            <div className="px-stat">
              <p className="px-stat__n" data-count data-to="4.8" data-decimals="1" data-suffix="×">
                4.8×
              </p>
              <p>prefill on a 35B model larger than RAM</p>
            </div>
            <div className="px-stat">
              <p className="px-stat__n" data-count data-to="833" data-decimals="0">
                833
              </p>
              <p>tests in the ramharness suite</p>
            </div>
            <div className="px-stat">
              <p className="px-stat__n" data-count data-to="7" data-decimals="0">
                7
              </p>
              <p>model providers, local and cloud</p>
            </div>
          </div>
        </section>

        {/* ---------------- the engine ---------------- */}
        <section className="px-section" id="raminfer" aria-labelledby="raminfer-h">
          <div className="px-wrap px-split">
            <div>
              <SectionHead
                ornament
                kicker="raminfer · the engine"
                id="raminfer-h"
                title="The model runs on your own processor"
                lead="Up to 35B parameters on 16 GB of RAM. No installer, no account, and nothing you type leaves the computer."
              />
              <ul className="px-feats" data-stagger>
                {RAMINFER_FEATURES.map((f) => (
                  <li key={f.title} className="px-feat px-frame">
                    <span className="px-feat__ico">
                      <PixelIcon name={f.icon} size={30} />
                    </span>
                    <span>
                      <b>{f.title}</b>
                      {f.body}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="px-row">
                <a className="px-btn px-btn--ink" href={RELEASES}>
                  Download raminfer
                </a>
                <a className="px-btn px-btn--light" href={GUIDE}>
                  Read the guide
                </a>
              </div>
            </div>
            <div className="px-3d px-engine-col" data-reveal>
              <div className="px-chipcard px-frame" data-tilt="5" tabIndex={0}>
                <div className="px-chipcard__media">
                  <Image
                    src="/art/chip-earth.webp"
                    alt="Isometric pixel processor representing local CPU inference"
                    fill
                    sizes="(max-width: 900px) 100vw, 480px"
                    className="px-chipcard__img px-chipcard__img--base"
                  />
                  <Image
                    src="/art/chip-neon.webp"
                    alt=""
                    fill
                    sizes="(max-width: 900px) 100vw, 480px"
                    className="px-chipcard__img px-chipcard__img--hover"
                    aria-hidden="true"
                  />
                  <span className="px-chipcard__badge">CPU · AVX2 · Hover to ignite</span>
                </div>
              </div>
              <Terminal
                className="px-3d__in"
                title="raminfer"
                meta={`PowerShell · ${RAMINFER_VERSION}`}
                label="A terminal running raminfer bench: Qwen3.5-0.8B prefills 514.9 tokens a second and decodes 67.5; Qwen3.5-4B prefills 84.2 and decodes 14.1, on an i5-13420H laptop"
                lines={[
                  { k: "cmd", t: "raminfer bench" },
                  { k: "dim", t: "4 runs · i5-13420H (4P + 4E) · 16 GB DDR5 · no GPU" },
                  { k: "out", html: "Qwen3.5-0.8B prefill <em>pp512</em><b>514.9 t/s</b>", wait: 250 },
                  { k: "out", html: "Qwen3.5-0.8B decode <em>tg128</em><b>67.5 t/s</b>", wait: 250 },
                  { k: "out", html: "Qwen3.5-4B prefill <em>pp512</em><b>84.2 t/s</b>", wait: 250 },
                  { k: "out", html: "Qwen3.5-4B decode <em>tg128</em><b>14.1 t/s</b>", wait: 250 },
                  { k: "ok", t: "✓ Done · 4 runs on the CPU", wait: 200 },
                  { k: "cmd", t: "raminfer web", wait: 400 },
                  { k: "dim", t: "Chat open at http://127.0.0.1:8080", wait: 100 },
                ]}
              />
            </div>
          </div>
        </section>

        {/* ---------------- benchmarks: a dark game screen ---------------- */}
        <section className="px-section px-dark" id="speed" aria-labelledby="speed-h">
          <div className="px-wrap">
            <SectionHead
              center
              kicker="Benchmarks"
              id="speed-h"
              title="Faster than llama.cpp on the same laptop"
              lead="Measured back to back on an i5-13420H with 16 GB of RAM. Longer bar is better."
            />
            <div className="px-bench" role="table" aria-label="raminfer against llama.cpp">
              {BENCH.map((b) => {
                const theirsPct = b.lowerIsBetter ? (b.ours / b.theirs) * 100 : (b.theirs / b.ours) * 100;
                return (
                  <div className="px-bench__row" role="row" key={b.model + b.test} data-reveal>
                    <div className="px-bench__name" role="rowheader">
                      <b>{b.model}</b>
                      <span>{b.test}</span>
                    </div>
                    <div className="px-bench__bars" role="cell">
                      <span className="px-bench__line">
                        <span className="px-bench__who">raminfer</span>
                        <XpBar pct={100} tone="grass" />
                        <b>
                          {b.ours.toLocaleString("en-US")} {b.unit}
                        </b>
                      </span>
                      <span className="px-bench__line px-bench__line--them">
                        <span className="px-bench__who">llama.cpp</span>
                        <XpBar pct={Math.max(4, theirsPct)} tone="stone" />
                        <b>
                          {b.theirs.toLocaleString("en-US")} {b.unit}
                        </b>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="px-proof">
              {PROOF.map((p) => (
                <div className="px-proof__item" key={p.label}>
                  <p className="px-proof__n" data-count data-to={p.to} data-decimals={p.decimals} data-prefix={p.prefix ?? ""} data-suffix={p.suffix}>
                    {p.prefix ?? ""}
                    {p.to}
                    {p.suffix}
                  </p>
                  <p>{p.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- the agent ---------------- */}
        <section className="px-section px-harness" id="ramharness" aria-labelledby="harness-h">
          <canvas className="px-harness__glow" data-dither="7" aria-hidden="true" />
          <div className="px-wrap">
            <SectionHead
              ornament
              center
              kicker={`ramharness · new in ${HARNESS_VERSION}`}
              id="harness-h"
              title={
                <>
                  An agent that works with <span className="px-pix">any model</span>
                </>
              }
              lead={
                <>
                  It reads, edits and runs code on raminfer, Ollama or a cloud model, inside an OS sandbox, and writes every step to a log you can replay.
                </>
              }
            />
            <div className="px-showcase" data-scrub="1">
              <div className="px-showcase__tilt">
                <HarnessDesktop />
                <HarnessCli className="px-showcase__cli" />
              </div>
            </div>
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
            <div className="px-row px-row--center">
              <a className="px-btn px-btn--ink px-btn--lg" href={HARNESS_SETUP}>
                Download for Windows
              </a>
              <Link className="px-btn px-btn--light px-btn--lg" href="/ramharness">
                Everything ramharness does
              </Link>
            </div>
          </div>
        </section>

        {/* ---------------- three levels ---------------- */}
        <section className="px-section px-tint" aria-labelledby="steps-h">
          <div className="px-wrap">
            <SectionHead center kicker="Getting started" id="steps-h" title="Three levels to your first agent run" />
            <ol className="px-levels" data-stagger>
              <li className="px-level px-frame">
                <div className="px-level__art">
                  <Image src="/art/level-install.webp" alt="Pixel art workshop with a glowing green crystal on an anvil" fill sizes="(max-width: 900px) 100vw, 360px" />
                  <span className="px-level__lv">LV 1</span>
                </div>
                <h3 className="px-h3">Install</h3>
                <p>Run the ramharness installer. You get the desktop app and the ramharness command, no admin rights.</p>
                <code className="px-level__code">ramharness-setup-x64.exe</code>
              </li>
              <li className="px-level px-frame">
                <div className="px-level__art">
                  <Image src="/art/level-model.webp" alt="Pixel art pedestal holding green and blue orbiting orbs" fill sizes="(max-width: 900px) 100vw, 360px" />
                  <span className="px-level__lv">LV 2</span>
                </div>
                <h3 className="px-h3">Pick a model</h3>
                <p>Serve one at home with raminfer or Ollama, or add a key for NIM, Gemini, OpenAI or OpenRouter.</p>
                <code className="px-level__code">raminfer serve</code>
              </li>
              <li className="px-level px-frame">
                <div className="px-level__art">
                  <Image src="/art/level-run.webp" alt="Pixel art stone beacon lit with a green and blue flame" fill sizes="(max-width: 900px) 100vw, 360px" />
                  <span className="px-level__lv">LV 3</span>
                </div>
                <h3 className="px-h3">Put it to work</h3>
                <p>Ask for a change. Approve what it wants to run. Every step is logged, and any of it can be rewound.</p>
                <code className="px-level__code">ramharness chat --provider raminfer</code>
              </li>
            </ol>
          </div>
        </section>

        {/* ---------------- how a task is routed ---------------- */}
        <section className="px-route" id="route" data-scrub="3" data-step="0" aria-labelledby="route-h">
          <div className="px-route__sticky">
            <div className="px-wrap">
              <SectionHead kicker="How it routes" id="route-h" title="Each step goes to the cheapest place that can do it well" />
              <div className="px-route__board">
                <ol className="px-route__steps">
                  <li data-s="0" className="px-frame">
                    <PixelIcon name="chip" size={30} />
                    <span>
                      <b>Routine steps run on your PC</b>
                      Reading files, small edits and summaries run on raminfer or Ollama. Free, and private.
                    </span>
                  </li>
                  <li data-s="1" className="px-frame">
                    <PixelIcon name="cloud" size={30} />
                    <span>
                      <b>Hard steps go to a cloud model you pick</b>
                      When a turn struggles, ramharness escalates to a stronger model, with fallbacks for outages.
                    </span>
                  </li>
                  <li data-s="2" className="px-frame">
                    <PixelIcon name="lock" size={30} />
                    <span>
                      <b>Sensitive steps wait for you</b>
                      Commands run in a sandbox with the network off. Anything risky asks your approval first.
                    </span>
                  </li>
                </ol>
                <div className="px-route__map px-frame px-frame--night" aria-hidden="true">
                  <Image
                    className="px-route__bg"
                    src="/art/world-router.webp"
                    alt=""
                    fill
                    sizes="(max-width: 1080px) 100vw, 56vw"
                  />
                  <div className="px-route__scrim" />
                  <div className="px-route__task">
                    <PixelIcon name="scroll" size={28} />
                    Task
                  </div>
                  <div className="px-route__hub">
                    <PixelIcon name="route" size={34} />
                    ramharness
                  </div>
                  <div className="px-route__lanes">
                    <div className="px-lane" data-s="0">
                      <PixelIcon name="chip" size={26} /> Your PC <em>free</em>
                    </div>
                    <div className="px-lane" data-s="1">
                      <PixelIcon name="cloud" size={26} /> Cloud <em>hard steps</em>
                    </div>
                    <div className="px-lane" data-s="2">
                      <PixelIcon name="lock" size={26} /> You <em>approve</em>
                    </div>
                  </div>
                  <span className="px-route__packet" />
                  <span className="px-route__prog">
                    <i />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- statement ---------------- */}
        <section className="px-section px-statement" aria-label="Our idea">
          <div className="px-wrap">
            <Ornament />
            <p className="px-statement__t" data-reveal>
              {statement.split(" ").map((w, wi) => (
                <span className="px-word" key={wi}>
                  {w.split("").map((ch, ci) => (
                    <span className="px-ch" key={ci} style={{ "--i": wi * 6 + ci } as React.CSSProperties}>
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </p>
            <p className="px-lead px-statement__lead" data-reveal>
              Most of what people ask an AI is routine. It should not need a cloud subscription, a rate limit or your files on someone else&apos;s server.
            </p>
          </div>
        </section>

        {/* ---------------- downloads ---------------- */}
        <section className="px-section px-tint" id="download" aria-labelledby="download-h">
          <div className="px-wrap">
            <SectionHead center kicker="Downloads" id="download-h" title="Pick up the betas" lead="Both are free. Both are open source on GitHub." />
            <div className="px-dls" data-stagger>
              <div className="px-dl px-frame">
                <div className="px-dl__head">
                  <PixelIcon name="window" size={44} />
                  <div>
                    <h3 className="px-h3">ramharness</h3>
                    <p className="px-muted">{HARNESS_VERSION} · Windows 10/11 x64</p>
                  </div>
                </div>
                <a className="px-btn px-btn--ink px-btn--block" href={HARNESS_SETUP}>
                  Download the installer
                </a>
                <p className="px-small">Desktop app plus the ramharness command on your PATH. No admin rights. Not code-signed yet: if SmartScreen asks, choose More info, then Run anyway.</p>
                <p className="px-dl__label">CLI only, for servers and CI</p>
                <div className="px-code">
                  <pre id="cli-install">{`gh release download --repo suyashkrishangarg/ramharness --pattern install.ps1 --dir $env:TEMP --clobber
powershell -NoProfile -ExecutionPolicy Bypass -File "$env:TEMP\\install.ps1"`}</pre>
                  <button className="px-copy" type="button" data-copy="cli-install" data-no-burst>
                    Copy
                  </button>
                </div>
                <p className="px-small">
                  Also: <a href={HARNESS_RELEASES}>the VS Code extension (.vsix)</a> and <a href={HARNESS_GITHUB}>build from source</a> on Linux and macOS.
                </p>
              </div>
              <div className="px-dl px-frame">
                <div className="px-dl__head">
                  <PixelIcon name="chip" size={44} />
                  <div>
                    <h3 className="px-h3">raminfer</h3>
                    <p className="px-muted">{RAMINFER_VERSION} · Windows and Linux x64</p>
                  </div>
                </div>
                <div className="px-row px-row--tight">
                  <a className="px-btn px-btn--sea" href={RAMINFER_ZIP}>
                    Windows zip
                  </a>
                  <a className="px-btn px-btn--sea" href={RAMINFER_TAR}>
                    Linux tar.gz
                  </a>
                </div>
                <p className="px-small">No installer. On Windows, extract the zip and double-click raminfer.exe. Needs a 64-bit processor with AVX2; a graphics card is optional.</p>
                <p className="px-dl__label">Linux</p>
                <div className="px-code">
                  <pre id="linux-install">{`tar xzf raminfer-linux-x64.tar.gz && cd raminfer && ./raminfer chat`}</pre>
                  <button className="px-copy" type="button" data-copy="linux-install" data-no-burst>
                    Copy
                  </button>
                </div>
                <p className="px-small">
                  <a href={GUIDE}>Step-by-step guide</a> · <a href={`${RELEASES}/tag/${RAMINFER_VERSION}`}>release notes</a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- questions ---------------- */}
        <section className="px-section" id="faq" aria-labelledby="faq-h">
          <div className="px-wrap px-split px-split--top">
            <div className="px-faq-head">
              <SectionHead kicker="Questions" id="faq-h" title="Before you press start" lead="About the betas, your computer and your data." />
              <div className="px-mascot" aria-hidden="true" data-reveal>
                <Image src="/art/mascot-guide.webp" alt="" width={160} height={247} />
              </div>
            </div>
            <div className="px-faq" data-stagger>
              {FAQ.map(([q, a], i) => (
                <details key={q} className="px-faq__item px-frame" open={i === 0}>
                  <summary data-no-burst>
                    {q}
                    <span className="px-faq__plus" aria-hidden="true" />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <PixelFooter title="Press start. Both betas are free." line="raminfer for the engine, ramharness for the agent. Open source and local first." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
    </>
  );
}
