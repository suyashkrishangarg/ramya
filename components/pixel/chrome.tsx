/* the public site's announcement bar, nav and footer (app/(site)/pixel.css: .px-announce, .px-nav, .px-foot). */
import Image from "next/image";
import Link from "next/link";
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
import { Bot, Sparkle } from "./sprites";

export function Logo() {
  return (
    <Link className="px-logo" href="/" aria-label="ramya ai, home">
      <span className="px-logo__mark">
        <Image src="/ramya_logo_whitebg.png" width={28} height={28} alt="" priority />
      </span>
      <span className="px-logo__word">ramya ai</span>
    </Link>
  );
}

export function PixelNav({ current }: { current?: "home" | "ramharness" | "about" | "contact" }) {
  const cur = (k: string) => (current === k ? { "aria-current": "page" as const } : {});
  return (
    <header className="px-nav">
      <a className="px-skip" href="#main">
        Skip to content
      </a>
      <Link className="px-announce" href="/ramharness">
        <span className="px-announce__sp" aria-hidden="true">
          <Sparkle scale={1} />
          <Sparkle scale={2} />
        </span>
        <span>
          ramharness {HARNESS_VERSION} is live: desktop app, CLI and VS Code. <u>Get it</u>
        </span>
        <span className="px-announce__sp" aria-hidden="true">
          <Sparkle scale={2} />
          <Sparkle scale={1} />
        </span>
      </Link>
      <div className="px-nav__bar">
        <Logo />
        <nav className="px-nav__menu" aria-label="Main">
          <Link className="px-nav__link" href="/#products">
            Products
          </Link>
          <Link className="px-nav__link" href="/ramharness" {...cur("ramharness")}>
            ramharness
          </Link>
          <Link className="px-nav__link" href="/#raminfer">
            raminfer
          </Link>
          <Link className="px-nav__link" href="/about" {...cur("about")}>
            About
          </Link>
          <Link className="px-nav__link" href="/contact" {...cur("contact")}>
            Contact
          </Link>
          <Link className="px-btn px-btn--ink px-nav__only-sm" href="/#download">
            Download
          </Link>
        </nav>
        <div className="px-nav__actions">
          <a className="px-btn px-btn--light px-btn--sm" href={HARNESS_GITHUB}>
            GitHub
          </a>
          <Link className="px-btn px-btn--ink px-btn--sm" href="/#download">
            Download
          </Link>
        </div>
        <button className="px-nav__toggle" type="button" aria-expanded="false" aria-label="Menu" data-nav-toggle data-no-burst>
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className="px-xp" aria-hidden="true">
        <i />
      </div>
    </header>
  );
}

export function PixelFooter({ title, line }: { title: string; line: string }) {
  return (
    <footer className="px-foot">
      <section className="px-close px-close--art" aria-labelledby="close-h">
        <Image
          className="px-close__img"
          src="/art/footer-panorama.webp"
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
        />
        <div className="px-close__scrim" aria-hidden="true" />
        <canvas className="px-close__flies" data-fireflies="26" aria-hidden="true" />
        <div className="px-wrap px-close__in" data-reveal>
          <p className="px-kicker px-kicker--line px-kicker--light">Free open betas</p>
          <h2 className="px-h2" id="close-h">
            {title}
          </h2>
          <p className="px-lead">{line}</p>
          <div className="px-row px-row--center">
            <a className="px-btn px-btn--moss px-btn--lg" href={HARNESS_SETUP}>
              Get ramharness
            </a>
            <a className="px-btn px-btn--light px-btn--lg" href={RELEASES}>
              Get raminfer
            </a>
          </div>
        </div>
        <div className="px-close__ground" aria-hidden="true">
          <Bot />
        </div>
      </section>
      <div className="px-foot__main">
        <div className="px-wrap">
          <div className="px-foot__cols">
            <div className="px-foot__brand">
              <Logo />
              <p>Local-first AI, built in India.</p>
            </div>
            <div>
              <h3>raminfer</h3>
              <ul>
                <li><Link href="/#raminfer">The engine</Link></li>
                <li><Link href="/#speed">Benchmarks</Link></li>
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
              </ul>
            </div>
            <div>
              <h3>Company</h3>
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
            <span>© 2026 ramya ai</span>
            <span>Product names and logos are trademarks of their owners</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
