import type { Metadata } from "next";
import Link from "next/link";
import { GITHUB, GUIDE, ISSUES, RAMINFER_VERSION, RELEASES } from "@/components/site/chrome";
import { PageHero, PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { PixelIcon } from "@/components/pixel/pixel-icon";
import { BenchBars, Morph, SectionHead, Terminal, Vista, VistaTerm } from "@/components/pixel/ui";
import { MACHINE, PROOF, RAMINFER_COMMANDS, RAMINFER_FEATURES } from "@/components/pixel/content";

/*
  the raminfer page: the engine, its numbers against llama.cpp, what it does, a bench run, the
  commands, what it needs, and the downloads.
*/

export const metadata: Metadata = {
  title: "raminfer: run models up to 40B on your own computer",
  description:
    "raminfer is the fastest and most complete way to run models up to 40B parameters on your own computer: models larger than your RAM, lossless drafting, and the OpenAI, Anthropic and Ollama APIs. Free for Windows and Linux.",
  alternates: { canonical: "/raminfer" },
  openGraph: {
    title: "raminfer: run models up to 40B on your own computer",
    description: "Faster than llama.cpp on the same laptop, with zero silent quality loss. Free and open source.",
    url: "/raminfer",
  },
};

const RAMINFER_ZIP = `${GITHUB}/releases/latest/download/raminfer-windows-x64.zip`;
const RAMINFER_TAR = `${GITHUB}/releases/latest/download/raminfer-linux-x64.tar.gz`;

export default function RaminferPage() {
  return (
    <>
      <PixelNav current="raminfer" />
      <main id="main">
        <PageHero
          scene="golden"
          kicker={`raminfer ${RAMINFER_VERSION} · open beta`}
          title="Models up to 40B,"
          accent="on your own computer."
          lead={
            <>
              <b>The fastest and most complete way to run them</b>, designed from the bare-metal physics of the machine in front of it. Zero silent quality loss, and every number measured, reproducible and dated.
            </>
          }
          morph="40b,chip,free"
        >
          <div className="px-row" data-fx="rise">
            <a className="px-btn px-btn--lg" href={RELEASES}>
              Download raminfer <span className="px-arr">→</span>
            </a>
            <a className="px-btn px-btn--light px-btn--lg" href="#bench">
              See the numbers
            </a>
          </div>
          <p className="px-hero__note" data-fx="rise">
            <span>Windows and Linux · no installer · no account · MIT</span>
          </p>
        </PageHero>

        {/* ---------------- benchmarks ---------------- */}
        <section className="px-section px-dark" id="bench" aria-labelledby="bench-h">
          <div className="px-wrap">
            <div className="px-head-row">
              <SectionHead
                tone="light"
                kicker="Benchmarks"
                id="bench-h"
                title="Same laptop, same models,"
                accent="back to back."
                lead={`Against llama.cpp on an ${MACHINE}. The longer bar is better.`}
              />
              <Morph shape="48" tone="night" />
            </div>
            <BenchBars />
            <div className="px-stats" data-stagger>
              {PROOF.slice(0, 3).map((p) => (
                <div className="px-stat" key={p.label} data-fx="rise">
                  <p className="px-stat__n" data-count={p.to} data-dec={p.decimals} data-pre={p.prefix ?? ""} data-suf={p.suffix}>
                    {p.prefix ?? ""}
                    {p.to}
                    {p.suffix}
                  </p>
                  <p>{p.label}</p>
                </div>
              ))}
              <div className="px-stat" data-fx="rise">
                <p className="px-stat__n" data-count="40" data-dec="0" data-suf="B">
                  40B
                </p>
                <p>parameters: the size of model raminfer is built to run at home</p>
              </div>
            </div>
            <p className="px-small" style={{ marginTop: 30 }}>
              Run <code>raminfer bench</code> to measure your own machine. Methods and dates are in <a href={GITHUB}>the README</a>.
            </p>
          </div>
        </section>

        {/* ---------------- features ---------------- */}
        <section className="px-section" aria-labelledby="feat-h">
          <div className="px-wrap">
            <div className="px-head-row">
              <SectionHead kicker="What it does" id="feat-h" title="Everything a local model" accent="should do." lead="Chat, apps, pictures and speech, on your own processor. A graphics card is used when present, never required." />
              <Morph shape="chip" tone="moss" />
            </div>
            <ul className="px-feats" data-stagger>
              {RAMINFER_FEATURES.map((f) => (
                <li key={f.title} className="px-feat px-frame" data-fx="rise">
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
          </div>
        </section>

        {/* ---------------- a run ---------------- */}
        <section className="px-section px-tint" aria-labelledby="run-h">
          <div className="px-wrap px-split">
            <div>
              <SectionHead
                kicker="In the terminal"
                id="run-h"
                title="Unzip it."
                accent="Run it."
                lead="No installer and no account. Pull a tested model that fits your memory, chat in the terminal or the browser, or serve it to your other apps."
              />
              <dl className="px-cmds px-cmds--light" data-stagger>
                {RAMINFER_COMMANDS.map(([c, d]) => (
                  <div key={c} data-fx="rise">
                    <dt>
                      <code>{c}</code>
                    </dt>
                    <dd>{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Terminal
              title="raminfer"
              meta={`PowerShell · ${RAMINFER_VERSION}`}
              label="A terminal running raminfer bench: Qwen3.5-0.8B prefills 514.9 tokens a second and decodes 67.5; Qwen3.5-4B prefills 84.2 and decodes 14.1, on an i5-13420H laptop"
              lines={[
                { kind: "cmd", text: "raminfer bench" },
                { kind: "out", text: "i5-13420H (4P + 4E) · 16 GB DDR5 · no GPU", dim: true },
                { kind: "out", text: <>Qwen3.5-0.8B prefill pp512 <b>514.9 t/s</b></> },
                { kind: "out", text: <>Qwen3.5-0.8B decode tg128 <b>67.5 t/s</b></> },
                { kind: "out", text: <>Qwen3.5-4B prefill pp512 <b>84.2 t/s</b></> },
                { kind: "out", text: <>Qwen3.5-4B decode tg128 <b>14.1 t/s</b></> },
                { kind: "ok", text: "✓ Done · 4 runs on the CPU" },
                { kind: "cmd", text: "raminfer web" },
                { kind: "out", text: "Chat open at http://127.0.0.1:8080", dim: true },
              ]}
            />
          </div>
        </section>

        {/* ---------------- what it needs + download ---------------- */}
        <section className="px-section" id="download" aria-labelledby="dl-h">
          <div className="px-wrap px-split">
            <div className="px-card px-frame px-picture" data-fx="dissolve" data-tilt="4">
              <Vista scene="golden">
                <VistaTerm
                  lines={[
                    { cmd: "raminfer web" },
                    { out: "Chat open at http://127.0.0.1:8080" },
                  ]}
                />
              </Vista>
              <span className="px-card__glare" aria-hidden="true" />
            </div>
            <div>
              <SectionHead kicker="Download" id="dl-h" title="Free, for the computer" accent="you already have." />
              <ul className="px-ticks" data-stagger>
                <li data-fx="rise">Windows 10 or 11, or Linux, on a 64-bit Intel or AMD processor with AVX2</li>
                <li data-fx="rise">No graphics card needed; Vulkan and NVIDIA GPUs are used when present</li>
                <li data-fx="rise">16 GB of RAM runs a 35B mixture-of-experts model; smaller models need less</li>
                <li data-fx="rise">Macs are not supported yet</li>
              </ul>
              <div className="px-row">
                <a className="px-btn px-btn--sea" href={RAMINFER_ZIP}>
                  Windows zip
                </a>
                <a className="px-btn px-btn--sea" href={RAMINFER_TAR}>
                  Linux tar.gz
                </a>
              </div>
              <p className="px-small" style={{ marginTop: 18 }}>
                <a href={GUIDE}>Step-by-step guide</a> · <a href={`${RELEASES}/tag/${RAMINFER_VERSION}`}>release notes</a> · <a href={ISSUES}>report a bug</a> · want an agent on top? <Link href="/ramharness">ramharness</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <PixelFooter title="Your laptop can do more than you think." line="raminfer is free, open source, and runs on the processor you already have." />
    </>
  );
}
