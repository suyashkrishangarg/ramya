/*
  the frame of every public page: the announcement strip, the floating nav, the leaf layer, the
  afternoon hero of the inner pages, and the evening footer (styles in app/(site)/pixel.css).
*/
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  EMAIL,
  GITHUB,
  GUIDE,
  HARNESS_GITHUB,
  HARNESS_GUIDE,
  HARNESS_SETUP,
  HARNESS_VERSION,
  ISSUES,
  RELEASES,
} from "@/components/site/chrome";
import { Kicker, Morph, Words } from "./ui";

export function Logo() {
  return (
    <Link className="px-logo" href="/" aria-label="ramya ai, home">
      <Image className="px-logo__mark" src="/brand/ramya-mark-pixel-moss.svg" width={24} height={26} alt="" priority unoptimized />
      <span className="px-logo__word">ramya ai</span>
    </Link>
  );
}

type Page = "home" | "ramharness" | "raminfer" | "about" | "contact";

export function PixelNav({ current }: { current?: Page }) {
  const cur = (k: Page) => (current === k ? { "aria-current": "page" as const } : {});
  return (
    <>
      <canvas className="px-leaves" aria-hidden="true" />
      <header className="px-nav">
        <a className="px-skip" href="#main">
          Skip to content
        </a>
        <Link className="px-announce" href="/ramharness">
          <span className="px-announce__tag">New</span>
          <span>
            ramharness {HARNESS_VERSION}: one place for your keys, and an agent that remembers its thinking
          </span>
          <span className="px-announce__go" aria-hidden="true">
            →
          </span>
        </Link>
        <div className="px-nav__wrap">
          <nav className="px-nav__bar" aria-label="Main">
            <Logo />
            <div className="px-nav__menu" id="px-menu">
              <Link className="px-nav__link" href="/ramharness" {...cur("ramharness")}>
                ramharness
              </Link>
              <Link className="px-nav__link" href="/raminfer" {...cur("raminfer")}>
                raminfer
              </Link>
              <Link className="px-nav__link" href="/raminfer#bench">
                Benchmarks
              </Link>
              <Link className="px-nav__link" href="/about" {...cur("about")}>
                About
              </Link>
              <Link className="px-nav__link" href="/contact" {...cur("contact")}>
                Contact
              </Link>
            </div>
            <div className="px-nav__actions">
              <a className="px-btn px-btn--light px-btn--sm px-nav__gh" href={HARNESS_GITHUB}>
                GitHub
              </a>
              <Link className="px-btn px-btn--sm" href="/#download">
                Download
              </Link>
              <button className="px-nav__toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="px-menu" data-nav-toggle>
                <span />
                <span />
                <span />
              </button>
            </div>
          </nav>
          <span className="px-xp" aria-hidden="true">
            <i />
          </span>
        </div>
      </header>
    </>
  );
}

/** the afternoon world behind an inner page's opening */
export function PageHero({
  scene = "day",
  kicker,
  title,
  accent,
  lead,
  children,
  morph,
  side,
}: {
  scene?: "day" | "golden";
  kicker: string;
  title: string;
  accent?: string;
  lead: ReactNode;
  children?: ReactNode;
  morph?: string;
  side?: ReactNode;
}) {
  const n = title.split(" ").length;
  return (
    <section className={`px-hero px-hero--page${side ? " px-hero--side" : ""}`} aria-labelledby="hero-h">
      <canvas className="px-scene" data-scene={scene} aria-hidden="true" />
      <div className="px-wrap px-hero__grid">
        <div className="px-hero__text">
          <Kicker tone="sea">{kicker}</Kicker>
          <h1 className="px-h1" id="hero-h" data-fx="drop">
            <Words text={title} />
            {accent ? (
              <span className="px-h1__pix px-pix">
                <Words text={accent} from={n} />
              </span>
            ) : null}
          </h1>
          <p className="px-lead px-lead--glass" data-fx="rise">
            {lead}
          </p>
          {children}
        </div>
        {side ? <div className="px-hero__side" data-fx="dissolve">{side}</div> : morph ? <Morph shape={morph} className="px-morph--hero" /> : null}
      </div>
    </section>
  );
}

export function PixelFooter({ title, line, accent = "Press start." }: { title: string; line: string; accent?: string }) {
  return (
    <footer className="px-foot">
      <section className="px-dusk" aria-labelledby="dusk-h">
        <canvas className="px-scene" data-scene="dusk" aria-hidden="true" />
        <div className="px-wrap px-dusk__in">
          <Kicker tone="light">Free open betas</Kicker>
          <h2 className="px-h2" id="dusk-h" data-fx="drop">
            <Words text={title} />{" "}
            <span className="px-dusk__accent">
              <Words text={accent} from={title.split(" ").length} />
            </span>
          </h2>
          <p className="px-lead" data-fx="rise">
            {line}
          </p>
          <div className="px-row px-row--center" data-fx="rise">
            <a className="px-btn px-btn--moss px-btn--lg" href={HARNESS_SETUP} data-gather>
              Get ramharness
            </a>
            <a className="px-btn px-btn--light px-btn--lg" href={RELEASES} data-gather>
              Get raminfer
            </a>
          </div>
          <p className="px-dusk__hint" aria-hidden="true">
            hover a button and the fireflies gather
          </p>
        </div>
      </section>
      <div className="px-foot__main">
        <div className="px-wrap">
          <div className="px-foot__cols">
            <div className="px-foot__brand">
              <Logo />
              <p>Open-source AI, built in India. Fast local inference and an agent harness you can trust.</p>
            </div>
            <div>
              <h3>raminfer</h3>
              <ul>
                <li><Link href="/raminfer">The engine</Link></li>
                <li><Link href="/raminfer#bench">Benchmarks</Link></li>
                <li><a href={GUIDE}>Guide</a></li>
                <li><a href={GITHUB}>Source</a></li>
              </ul>
            </div>
            <div>
              <h3>ramharness</h3>
              <ul>
                <li><Link href="/ramharness">Overview</Link></li>
                <li><Link href="/ramharness#install">Install</Link></li>
                <li><a href={HARNESS_GUIDE}>User guide</a></li>
                <li><a href={HARNESS_GITHUB}>Source</a></li>
                <li><Link href="/ramharness/privacy">Privacy</Link></li>
              </ul>
            </div>
            <div>
              <h3>ramya ai</h3>
              <ul>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/signup">Early access list</Link></li>
                <li><a href={ISSUES}>Report a bug</a></li>
                <li><a href={EMAIL}>Email us</a></li>
              </ul>
            </div>
          </div>
          <p className="px-foot__word" aria-hidden="true">
            ramya ai
          </p>
          <div className="px-foot__legal">
            <span>© 2026 ramya ai · built in India</span>
            <span>raminfer is MIT-licensed · ramharness is Apache-2.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
