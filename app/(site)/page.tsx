import { redirect } from "next/navigation";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { GetApp } from "@/components/pixel/get-app";
import { PixelIcon } from "@/components/pixel/pixel-icon";
import { BenchBars, SectionHead, Vista, VistaTerm, VistaWindow } from "@/components/pixel/ui";
import { AppShot, Tour } from "@/components/pixel/tour";
import { BENCH, FAQ, PROOF, SHIPPED, WORKS_WITH, day, releaseUrl } from "@/components/pixel/content";

/*
  the home page: what the company makes, the two products, the agent at work, the engine's numbers,
  why it can be trusted, what shipped lately, and questions. Installing has its own page (/download).
*/

export const dynamic = "force-dynamic";

type HomeProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const TRUST = [
  { icon: "lock" as const, title: "Asks before it acts", body: "Commands run in an operating-system sandbox with no network until you allow it. Anything risky waits for you." },
  { icon: "scroll" as const, title: "Every step on record", body: "A log of what the agent read, ran and changed. Any of it can be undone." },
  { icon: "heart" as const, title: "Nothing sent to us", body: "No telemetry and no account. Your messages go to the model you choose, or stay on your computer with a local one." },
  { icon: "chip" as const, title: "Open to inspection", body: "Both products are open source, and every number on this site comes with the way to measure it yourself." },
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

  return (
    <>
      <PixelNav current="home" />
      <main id="main">
        <section className="px-hero px-hero--home" aria-labelledby="hero-h">
          <canvas className="px-scene" data-scene="day" data-wires="off" aria-hidden="true" />
          <div className="px-wrap px-hero__center">
            <h1 className="px-h1" id="hero-h">
              Big models, on the computer <span className="px-h1__pix">you already own.</span>
            </h1>
            <p className="px-lead">
              ramya ai makes <b>ramharness</b>, an agent that does real work with any model, and <b>raminfer</b>, the engine that runs models up to 40B on an ordinary laptop.
            </p>
            <div className="px-row px-row--center">
              <GetApp />
              <Link className="px-btn px-btn--light px-btn--lg" href="#products">
                See the products
              </Link>
            </div>
            <p className="px-hero__note">Free and open source, for Windows, macOS and Linux</p>
          </div>
          <div className="px-wrap px-hero__stage">
            <AppShot shot="work" eager />
          </div>
        </section>

        <section className="px-works" aria-label="Works with">
          <div className="px-wrap">
            <p>Works with</p>
            {WORKS_WITH.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </section>

        <section className="px-section" id="products" aria-labelledby="products-h">
          <div className="px-wrap">
            <SectionHead
              id="products-h"
              title="An agent that does the work."
              accent="An engine that runs the model."
              lead="Each stands on its own. Together, the agent works on a model at home and reaches for the cloud only when you choose."
            />
            <div className="px-duo" data-stagger>
              <article className="px-card px-frame px-prod" data-fx="rise">
                <Vista className="px-prod__art" scene="dusk">
                  <VistaWindow src="/shots/app-home-dark.webp" alt="" width={1800} height={1125} />
                </Vista>
                <div className="px-prod__in">
                  <h3 className="px-h3">ramharness</h3>
                  <p>An agent for coding, research and documents. Use any model, local or cloud, from the desktop app, the terminal or VS Code.</p>
                  <div className="px-row">
                    <Link className="px-btn px-btn--light" href="/ramharness">
                      Explore ramharness
                    </Link>
                  </div>
                </div>
              </article>
              <article className="px-card px-frame px-prod" data-fx="rise">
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
                  <h3 className="px-h3">raminfer</h3>
                  <p>Runs models up to 40B on your own computer, even models larger than its memory, and speaks the OpenAI, Anthropic and Ollama APIs your apps already use.</p>
                  <div className="px-row">
                    <Link className="px-btn px-btn--light" href="/raminfer">
                      Explore raminfer
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="px-section px-tint" id="ramharness" aria-labelledby="harness-h">
          <div className="px-wrap">
            <SectionHead
              kicker="ramharness"
              id="harness-h"
              title="Hand it the work."
              accent="Keep the last word."
              lead="Ask for a fix, a report or a page. It reads, writes and runs what it needs, shows you each step, and stops where you should decide."
            />
            <Tour />
            <div className="px-row px-row--center px-row--after">
              <Link className="px-btn px-btn--light px-btn--lg" href="/ramharness">
                Everything ramharness does
              </Link>
            </div>
          </div>
        </section>

        <section className="px-section px-dark" id="raminfer" aria-labelledby="raminfer-h">
          <div className="px-wrap">
            <SectionHead
              tone="light"
              kicker="raminfer"
              id="raminfer-h"
              title="Faster than llama.cpp"
              accent="on the same laptop."
              lead="Measured back to back on an i5-13420H with 16 GB of RAM and no graphics card."
            />
            <BenchBars rows={[BENCH[0], BENCH[2], BENCH[4], BENCH[5]]} />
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
              <Link className="px-btn px-btn--light" href="/raminfer#bench">
                All the numbers
              </Link>
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="trust-h">
          <div className="px-wrap">
            <SectionHead id="trust-h" title="Your files, your keys," accent="your decision." />
            <div className="px-princ" data-stagger>
              {TRUST.map((h) => (
                <div className="px-open" key={h.title} data-fx="rise">
                  <PixelIcon name={h.icon} size={32} />
                  <h3 className="px-h3">{h.title}</h3>
                  <p>{h.body}</p>
                </div>
              ))}
            </div>
            <div className="px-row">
              <Link className="px-link" href="/security">
                How we keep your work safe →
              </Link>
            </div>
          </div>
        </section>

        <section className="px-section px-tint" aria-labelledby="news-h">
          <div className="px-wrap">
            <SectionHead id="news-h" title="Lately" />
            <div className="px-news">
              {SHIPPED.slice(0, 4).map((r) => (
                <a key={r.version} href={releaseUrl(r)}>
                  <time dateTime={r.date}>{day(r.date)}</time>
                  <b>
                    {r.product} {r.version}
                  </b>
                  <span>{r.body}</span>
                  <i aria-hidden="true">→</i>
                </a>
              ))}
            </div>
            <div className="px-row">
              <Link className="px-link" href="/changelog">
                The whole changelog →
              </Link>
            </div>
          </div>
        </section>

        <section className="px-section" id="faq" aria-labelledby="faq-h">
          <div className="px-wrap px-faq-wrap">
            <div className="px-sticky">
              <SectionHead id="faq-h" title="Questions" lead={<>Something else? <Link className="px-link" href="/contact">Write to us</Link>.</>} />
            </div>
            <div className="px-faq">
              {FAQ.map(([q, a], i) => (
                <details key={q} open={i === 0}>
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
      <PixelFooter title="Put your computer to work." line="Both products are free. Install one and give it something to do." />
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
