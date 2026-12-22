import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import {
  GITHUB,
  GUIDE,
  HARNESS_GITHUB,
  HARNESS_RELEASES,
  HARNESS_MAC_ARM,
  HARNESS_MAC_INTEL,
  HARNESS_SETUP,
  HARNESS_SIGNING,
  harnessLinux,
  HARNESS_VERSION,
  RAMINFER_VERSION,
  RELEASES,
} from "@/components/site/chrome";
import { PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon } from "@/components/pixel/pixel-icon";
import { BenchBars, Kicker, Morph, SectionHead, Vista, VistaTerm, VistaWindow, Words } from "@/components/pixel/ui";
import { AppShot, Tour } from "@/components/pixel/tour";
import { FAQ, MARQUEE, PROOF } from "@/components/pixel/content";

/*
  the home page: an afternoon world with the leaf layer gathering into shapes as you read, the two
  tools side by side, what we hold to, raminfer's numbers on a dark game screen, the ramharness app
  playing out a task, three steps to a first run, downloads, questions, and the evening footer.
*/

export const dynamic = "force-dynamic";

type HomeProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const RAMINFER_ZIP = `${GITHUB}/releases/latest/download/raminfer-windows-x64.zip`;
const RAMINFER_TAR = `${GITHUB}/releases/latest/download/raminfer-linux-x64.tar.gz`;

const HOLD = [
  { icon: "chip" as const, title: "Built from the hardware up", body: "raminfer is designed from the bare-metal physics of the machine in front of it: memory bandwidth, cache sizes, the exact instructions your processor has." },
  { icon: "pick" as const, title: "No silent quality loss", body: "Every shortcut is checked. Drafting is lossless, and an output that would change is a bug, not a trade-off." },
  { icon: "scroll" as const, title: "Measured, reproducible, dated", body: "Every number on this site was measured back to back on one laptop, with the commands to run it yourself." },
  { icon: "heart" as const, title: "Open, and yours", body: "Both tools are open source. Your model, your keys, your files, and a log of every step the agent took." },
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

  const title = "Big models, on the computer";
  const accent = "you already own.";

  return (
    <>
      <PixelNav current="home" />
      <main id="main">
        {/* ---------------- hero: the afternoon ---------------- */}
        <section className="px-hero px-hero--home" aria-labelledby="hero-h">
          <canvas className="px-scene" data-scene="day" data-wires="off" aria-hidden="true" />
          <div className="px-wrap px-hero__center">
            <Kicker tone="sea">raminfer {RAMINFER_VERSION} · ramharness {HARNESS_VERSION}</Kicker>
            <h1 className="px-h1" id="hero-h" data-fx="drop">
              <Words text={title} />
              <span className="px-h1__pix px-pix">
                <Words text={accent} from={title.split(" ").length} />
              </span>
            </h1>
            <p className="px-lead" data-fx="rise">
              <b>raminfer</b> runs models up to 40B parameters on an ordinary laptop. <b>ramharness</b> is an open agent for any model, local or cloud, that works in a sandbox and logs every step.
            </p>
            <div className="px-row px-row--center" data-fx="rise">
              <a className="px-btn px-btn--lg" href={HARNESS_SETUP}>
                Download ramharness <span className="px-arr">→</span>
              </a>
              <Link className="px-btn px-btn--light px-btn--lg" href="/raminfer">
                Meet raminfer
              </Link>
            </div>
            <p className="px-hero__note" data-fx="rise">
              <span>Free · open source · Windows, Linux and macOS</span>
            </p>
          </div>
          <div className="px-wrap px-hero__stage" data-fx="rise" data-noleaf>
            <AppShot shot="work" eager />
          </div>
        </section>

        {/* ---------------- works with ---------------- */}
        <section className="px-works" aria-label="Works with">
          <div className="px-marquee__track">
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i} aria-hidden={i >= MARQUEE.length || undefined}>
                {m}
              </span>
            ))}
          </div>
        </section>

        {/* ---------------- the two tools ---------------- */}
        <section className="px-section" id="products" aria-labelledby="products-h">
          <div className="px-wrap">
            <div className="px-head-row">
              <SectionHead
                kicker="Two tools, one idea"
                id="products-h"
                title="An engine that runs the model."
                accent="An agent that uses it."
                lead="Each works on its own. Together, the agent runs on a model at home and reaches for the cloud only when you choose."
              />
              <Morph shape="cup" tone="moss" />
            </div>
            <div className="px-duo" data-stagger>
              <article className="px-card px-frame px-prod" data-fx="dissolve" data-tilt="3">
                <Vista className="px-prod__art" scene="golden">
                  <VistaTerm
                    lines={[
                      { cmd: "raminfer bench" },
                      { out: <>Qwen3.5-4B decode <b>14.1 t/s</b></> },
                      { out: <>Qwen3.5-0.8B decode <b>67.5 t/s</b></> },
                      { ok: true, out: "✓ on a laptop CPU, no GPU" },
                    ]}
                  />
                </Vista>
                <div className="px-prod__in">
                  <span className="px-tag">open beta · {RAMINFER_VERSION}</span>
                  <h3 className="px-h3">raminfer</h3>
                  <p>The fastest and most complete way to run models up to 40B on your own computer. Models larger than your RAM, lossless drafting, and the OpenAI, Anthropic and Ollama APIs your apps already speak.</p>
                  <div className="px-row">
                    <Link className="px-btn" href="/raminfer">
                      Explore raminfer
                    </Link>
                    <Link className="px-link" href="/raminfer#bench">
                      See the benchmarks
                    </Link>
                  </div>
                </div>
                <span className="px-card__glare" aria-hidden="true" />
              </article>
              <article className="px-card px-frame px-prod" data-fx="dissolve" data-tilt="3">
                <Vista className="px-prod__art" scene="dusk">
                  <VistaWindow src="/shots/app-home-dark.webp" alt="" title="ramharness" width={1800} height={1125} />
                </Vista>
                <div className="px-prod__in">
                  <span className="px-tag px-tag--moss">new · {HARNESS_VERSION}</span>
                  <h3 className="px-h3">ramharness</h3>
                  <p>An open agent harness for coding and knowledge work. Any model, local or cloud, inside an operating-system sandbox, with a session log you can replay. Desktop app, CLI and VS Code extension.</p>
                  <div className="px-row">
                    <Link className="px-btn" href="/ramharness">
                      Explore ramharness
                    </Link>
                    <a className="px-link" href={HARNESS_SETUP}>
                      Windows installer
                    </a>
                  </div>
                </div>
                <span className="px-card__glare" aria-hidden="true" />
              </article>
            </div>
          </div>
        </section>

        {/* ---------------- what we hold to ---------------- */}
        <section className="px-section px-tint" aria-labelledby="hold-h">
          <div className="px-wrap">
            <div className="px-head-row">
              <SectionHead kicker="What we hold to" id="hold-h" title="Fast is easy to claim." accent="We show our work." />
              <Morph shape="check" tone="sea" />
            </div>
            <div className="px-princ" data-stagger>
              {HOLD.map((h) => (
                <div className="px-open" key={h.title} data-fx="rise">
                  <PixelIcon name={h.icon} size={40} />
                  <h3 className="px-h3">{h.title}</h3>
                  <p>{h.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- raminfer: the numbers ---------------- */}
        <section className="px-section px-dark" id="raminfer" aria-labelledby="raminfer-h">
          <div className="px-wrap">
            <div className="px-head-row">
              <SectionHead
                tone="light"
                kicker="raminfer · the engine"
                id="raminfer-h"
                title="Faster than llama.cpp,"
                accent="on the same laptop."
                lead="Back to back on an i5-13420H with 16 GB of RAM and no graphics card. The longer bar is better."
              />
              <Morph shape="48" tone="night" />
            </div>
            <BenchBars />
            <div className="px-stats" data-stagger>
              {PROOF.map((p) => (
                <div className="px-stat" key={p.label} data-fx="rise">
                  <p className="px-stat__n" data-count={p.to} data-dec={p.decimals} data-pre={p.prefix ?? ""} data-suf={p.suffix}>
                    {p.prefix ?? ""}
                    {p.to}
                    {p.suffix}
                  </p>
                  <p>{p.label}</p>
                </div>
              ))}
            </div>
            <div className="px-row">
              <Link className="px-btn px-btn--moss" href="/raminfer">
                How raminfer does it <span className="px-arr">→</span>
              </Link>
              <a className="px-btn px-btn--light" href={RELEASES}>
                Download raminfer
              </a>
            </div>
          </div>
        </section>

        {/* ---------------- ramharness: the agent at work ---------------- */}
        <section className="px-section px-agent" id="ramharness" aria-labelledby="harness-h">
          <div className="px-wrap">
            <div className="px-head-row">
              <SectionHead
                kicker={`ramharness · new in ${HARNESS_VERSION}`}
                id="harness-h"
                title="An agent you can leave"
                accent="with your code."
                lead="It reads, edits and runs code on raminfer, Ollama or a cloud model. Commands run in a sandbox unless you give it full access, anything risky waits for you, and every step lands in a log you can rewind."
              />
              <Morph shape="lock,log" tone="sea" />
            </div>
            <Tour />
            <div className="px-row px-row--center px-row--after">
              <a className="px-btn px-btn--lg" href={HARNESS_SETUP}>
                Download for Windows
              </a>
              <Link className="px-btn px-btn--light px-btn--lg" href="/ramharness">
                Everything ramharness does
              </Link>
            </div>
          </div>
        </section>

        {/* ---------------- three steps ---------------- */}
        <section className="px-section px-tint" aria-labelledby="steps-h">
          <div className="px-wrap">
            <SectionHead center kicker="Getting started" id="steps-h" title="Three steps to" accent="a first run." />
            <ol className="px-steps" data-stagger>
              {[
                { lv: "Step 1", icon: "window" as const, t: "Install", b: "Run the ramharness installer: the desktop app and the ramharness command, no admin rights.", c: "ramharness-setup-x64.exe" },
                { lv: "Step 2", icon: "chip" as const, t: "Pick a model", b: "Serve one at home with raminfer or Ollama, sign in with a ChatGPT plan, or add a key for NIM, Gemini, OpenAI or OpenRouter.", c: "raminfer serve" },
                { lv: "Step 3", icon: "term" as const, t: "Put it to work", b: "Ask for a change and approve what it wants to run. Every step is logged, and any of it can be rewound.", c: "ramharness chat" },
              ].map((s) => (
                <li className="px-card px-frame px-step" key={s.t} data-fx="dissolve">
                  <span className="px-step__lv">{s.lv}</span>
                  <div className="px-step__in" style={{ paddingTop: 30 }}>
                    <span className="px-card__ico">
                      <PixelIcon name={s.icon} size={32} />
                    </span>
                    <h3 className="px-h3">{s.t}</h3>
                    <p>{s.b}</p>
                    <code className="px-step__code">{s.c}</code>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- downloads ---------------- */}
        <section className="px-section" id="download" aria-labelledby="download-h">
          <div className="px-wrap">
            <div className="px-head-row">
              <SectionHead kicker="Downloads" id="download-h" title="Pick up" accent="the betas." lead="Both are free, and both are open source on GitHub." />
              <Morph shape="arrow" tone="moss" />
            </div>
            <div className="px-dls" data-stagger>
              <div className="px-dl px-frame" data-fx="dissolve">
                <div className="px-dl__head">
                  <PixelIcon name="window" size={44} />
                  <div>
                    <h3 className="px-h3">ramharness</h3>
                    <p className="px-small">{HARNESS_VERSION} · Windows, macOS and Linux</p>
                  </div>
                </div>
                <a className="px-btn" href={HARNESS_SETUP} style={{ justifySelf: "start" }}>
                  Download for Windows
                </a>
                <p className="px-small">Windows 10 and 11, x64. The desktop app plus the ramharness command on your PATH, for your user only, and it sets up Node.js and trail. Not code-signed yet: if SmartScreen asks, choose More info, then Run anyway. We are applying to the SignPath Foundation for free code signing: <a href={HARNESS_SIGNING}>code signing policy</a>.</p>
                <p className="px-dl__label">Mac, macOS 13 or newer</p>
                <p className="px-small">
                  The installer for <a href={HARNESS_MAC_ARM}>Apple silicon</a> or <a href={HARNESS_MAC_INTEL}>Intel</a>. Apple has not checked it yet: open it once, then choose Open Anyway in System Settings, Privacy &amp; Security.
                </p>
                <p className="px-dl__label">Linux</p>
                <p className="px-small">
                  Ubuntu and Debian: <a href={harnessLinux("x64", "deb")}>.deb for x64</a> or <a href={harnessLinux("arm64", "deb")}>arm64</a>. Fedora: <a href={harnessLinux("x64", "rpm")}>.rpm for x64</a> or <a href={harnessLinux("arm64", "rpm")}>arm64</a>. Others: AppImage for <a href={harnessLinux("x64", "AppImage")}>x64</a> or <a href={harnessLinux("arm64", "AppImage")}>arm64</a>, the app alone.
                </p>
                <p className="px-dl__label">Mac or Linux, from a terminal (without --app: the CLI only)</p>
                <div className="px-code">
                  <pre id="app-install">{`gh release download --repo suyashkrishangarg/ramharness --pattern install.sh && bash install.sh --app`}</pre>
                  <button className="px-copy" type="button" data-copy="app-install">
                    Copy
                  </button>
                </div>
                <p className="px-dl__label">Windows, CLI only</p>
                <div className="px-code">
                  <pre id="cli-install">{`gh release download --repo suyashkrishangarg/ramharness --pattern install.ps1 --dir $env:TEMP --clobber
powershell -NoProfile -ExecutionPolicy Bypass -File "$env:TEMP\\install.ps1"`}</pre>
                  <button className="px-copy" type="button" data-copy="cli-install">
                    Copy
                  </button>
                </div>
                <p className="px-small">
                  Also: <a href={HARNESS_RELEASES}>the VS Code extension (.vsix)</a>, and <a href={HARNESS_GITHUB}>build from source</a>.
                </p>
              </div>
              <div className="px-dl px-frame" data-fx="dissolve">
                <div className="px-dl__head">
                  <PixelIcon name="chip" size={44} />
                  <div>
                    <h3 className="px-h3">raminfer</h3>
                    <p className="px-small">{RAMINFER_VERSION} · Windows and Linux, x64</p>
                  </div>
                </div>
                <div className="px-row" style={{ marginTop: 0 }}>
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
                  <button className="px-copy" type="button" data-copy="linux-install">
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
        <section className="px-section px-tint" id="faq" aria-labelledby="faq-h">
          <div className="px-wrap px-faq-wrap">
            <div className="px-sticky">
              <SectionHead kicker="Questions" id="faq-h" title="Before you" accent="press start." lead="About the betas, your computer and your data." />
              <Image className="px-guide" src="/art/mascot-guide.webp" alt="" width={220} height={340} aria-hidden="true" />
            </div>
            <div className="px-faq" data-stagger>
              {FAQ.map(([q, a], i) => (
                <details key={q} className="px-frame" open={i === 0} data-fx="rise">
                  <summary>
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
      <PixelFooter title="Both betas are free." line="raminfer for the engine, ramharness for the agent. Open source, on your own computer." />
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
