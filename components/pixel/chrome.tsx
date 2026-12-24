/*
  the frame of every public page: the announcement strip and the nav, the two kinds of opening (the
  pixel afternoon, or words on paper), and the evening footer (styles in app/(site)/pixel.css).
*/
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { GUIDE, HARNESS_GITHUB, HARNESS_GUIDE, HARNESS_SIGNING, HARNESS_VERSION } from "@/components/site/chrome";
import { Morph } from "./ui";

export function Logo() {
  return (
    <Link className="px-logo" href="/" aria-label="ramya ai, home">
      <Image className="px-logo__mark" src="/brand/ramya-mark-pixel-moss.svg" width={24} height={26} alt="" priority unoptimized />
      <span className="px-logo__word">ramya ai</span>
    </Link>
  );
}

type Page = "home" | "ramharness" | "raminfer" | "download" | "changelog" | "security" | "about" | "contact";

const NAV: [Page, string][] = [
  ["ramharness", "ramharness"],
  ["raminfer", "raminfer"],
  ["security", "Security"],
  ["changelog", "Changelog"],
  ["about", "Company"],
];

/** `leaves`: the drifting leaf layer, for pages with a Morph to gather in */
export function PixelNav({ current, leaves }: { current?: Page; leaves?: boolean }) {
  return (
    <>
      {leaves ? <canvas className="px-leaves" aria-hidden="true" /> : null}
      <header className="px-nav">
        <a className="px-skip" href="#main">
          Skip to content
        </a>
        <Link className="px-announce" href="/changelog">
          <span className="px-announce__tag">New</span>
          <span>ramharness {HARNESS_VERSION} edits Word files and keeps their look</span>
        </Link>
        <div className="px-nav__wrap">
          <nav className="px-nav__bar" aria-label="Main">
            <Logo />
            <div className="px-nav__menu" id="px-menu">
              {NAV.map(([k, label]) => (
                <Link key={k} className="px-nav__link" href={`/${k}`} aria-current={current === k ? "page" : undefined}>
                  {label}
                </Link>
              ))}
            </div>
            <div className="px-nav__actions">
              <a className="px-btn px-btn--light px-btn--sm px-nav__gh" href={HARNESS_GITHUB}>
                GitHub
              </a>
              <Link className="px-btn px-btn--sm" href="/download">
                Download
              </Link>
              <button className="px-nav__toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="px-menu" data-nav-toggle>
                <span />
                <span />
                <span />
              </button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

/** the opening of a plain page: words on paper */
export function PageTop({ title, lead }: { title: string; lead: ReactNode }) {
  return (
    <section className="px-top" aria-labelledby="hero-h">
      <div className="px-wrap">
        <h1 className="px-h1" id="hero-h">
          {title}
        </h1>
        <p className="px-lead">{lead}</p>
      </div>
    </section>
  );
}

/** the afternoon world behind an inner page's opening */
export function PageHero({
  scene = "day",
  title,
  accent,
  lead,
  children,
  morph,
}: {
  scene?: "day" | "golden";
  title: string;
  accent?: string;
  lead: ReactNode;
  children?: ReactNode;
  morph?: string;
}) {
  return (
    <section className="px-hero" aria-labelledby="hero-h">
      <canvas className="px-scene" data-scene={scene} aria-hidden="true" />
      <div className="px-wrap px-hero__grid">
        <div className="px-hero__text">
          <h1 className="px-h1" id="hero-h">
            {title}
            {accent ? <span className="px-h1__pix"> {accent}</span> : null}
          </h1>
          <p className="px-lead px-lead--glass">{lead}</p>
          {children}
        </div>
        {morph ? <Morph shape={morph} className="px-morph--hero" /> : null}
      </div>
    </section>
  );
}

const COLS: [string, [string, string][]][] = [
  ["Products", [["ramharness", "/ramharness"], ["raminfer", "/raminfer"], ["Download", "/download"], ["Changelog", "/changelog"]]],
  ["Resources", [["ramharness guide", HARNESS_GUIDE], ["raminfer guide", GUIDE], ["Benchmarks", "/raminfer#bench"], ["Comparison", `${HARNESS_GITHUB}/blob/main/docs/comparison.md`]]],
  ["Company", [["About", "/about"], ["Contact", "/contact"], ["Early access", "/signup"], ["GitHub", HARNESS_GITHUB]]],
  ["Trust", [["Security", "/security"], ["Privacy", "/ramharness/privacy"], ["Code signing", HARNESS_SIGNING], ["Report a problem", `${HARNESS_GITHUB}/issues`]]],
];

export function PixelFooter({ title, line }: { title: string; line: string }) {
  return (
    <footer className="px-foot">
      <section className="px-dusk" aria-labelledby="dusk-h">
        <canvas className="px-scene" data-scene="dusk" aria-hidden="true" />
        <div className="px-wrap">
          <h2 className="px-h2" id="dusk-h">
            {title}
          </h2>
          <p className="px-lead">{line}</p>
          <div className="px-row px-row--center">
            <Link className="px-btn px-btn--lg" href="/download" data-gather>
              Download
            </Link>
            <Link className="px-btn px-btn--light px-btn--lg" href="/contact" data-gather>
              Talk to us
            </Link>
          </div>
        </div>
      </section>
      <div className="px-foot__main">
        <div className="px-wrap">
          <div className="px-foot__cols">
            <div className="px-foot__brand">
              <Logo />
              <p>AI cheap enough to use every day, on the computer you already own. Built in India.</p>
            </div>
            {COLS.map(([head, links]) => (
              <div key={head}>
                <h3>{head}</h3>
                <ul>
                  {links.map(([label, href]) => (
                    <li key={label}>{href.startsWith("/") ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="px-foot__legal">
            <span>© 2026 ramya ai</span>
            <span>Product names and logos belong to their owners</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
