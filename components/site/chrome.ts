/*
  the nav and the footer of the app pages (signup, profile, chat, the 404), as the kit's own markup
  (public/assets/system.css). The public site has its own, in components/pixel/chrome.tsx. `base` is "" on the home page and "/" on the
  inner pages, so every section link lands on the home page's section.
*/

export const GITHUB = "https://github.com/suyashkrishangarg/raminfer";
export const RELEASES = `${GITHUB}/releases`;
export const GUIDE = `${GITHUB}/blob/main/GUIDE.md`;
export const ISSUES = `${GITHUB}/issues`;
export const EMAIL = "mailto:ramya.ai.official@gmail.com";

export const HARNESS_GITHUB = "https://github.com/suyashkrishangarg/ramharness";
export const HARNESS_RELEASES = `${HARNESS_GITHUB}/releases/latest`;
export const HARNESS_SETUP = `${HARNESS_GITHUB}/releases/latest/download/ramharness-setup-x64.exe`;
export const HARNESS_MAC_ARM = `${HARNESS_GITHUB}/releases/latest/download/ramharness-macos-arm64.pkg`;
export const HARNESS_MAC_INTEL = `${HARNESS_GITHUB}/releases/latest/download/ramharness-macos-x64.pkg`;
/** kind: deb, rpm or AppImage */
export const harnessLinux = (arch: "x64" | "arm64", kind: string) => `${HARNESS_GITHUB}/releases/latest/download/ramharness-linux-${arch}.${kind}`;
export const HARNESS_GUIDE = `${HARNESS_GITHUB}/blob/main/docs/guide.md`;
export const HARNESS_SIGNING = `${HARNESS_GITHUB}/blob/main/docs/code-signing-policy.md`;
export const HARNESS_VERSION = "v0.4.13";
export const HARNESS_NOTES = `${HARNESS_GITHUB}/releases/tag/${HARNESS_VERSION}`;
export const RAMINFER_VERSION = "v0.1.1";

const ARROW =
  '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

const LOGO = (href: string) =>
  `<a class="nav__logo" href="${href}"><img class="brand-mark" src="/brand/icon-192.png" width="28" height="28" alt="">ramya ai</a>`;

export function navHtml(base: "" | "/", current?: "about" | "contact", opts: { member?: boolean } = {}) {
  const top = base === "" ? "#top" : "/";
  const cur = (k: string) => (current === k ? ' aria-current="page"' : "");
  return `
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    ${LOGO(top)}
    <nav class="nav__links" aria-label="Main">
      <div class="nav__item"><a class="nav__link" href="/raminfer">raminfer</a></div>
      <div class="nav__item"><a class="nav__link" href="/ramharness">ramharness</a></div>
      <div class="nav__item"><a class="nav__link" href="/raminfer#bench">Benchmarks</a></div>
      <div class="nav__item"><a class="nav__link" href="/about"${cur("about")}>About</a></div>
    </nav>
    <div class="nav__actions">
      ${opts.member ? '<a class="nav__link" href="/profile">Your spot</a>' : '<a class="nav__link" href="/signup">Early access</a>'}
      <a class="btn btn--primary" href="/#download">Download</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>`;
}

export function footerHtml(base: "" | "/", close: { h2: string; line: string }) {
  const top = base === "" ? "#top" : "/";
  return `
  <div class="wrap">
    <div class="closing__cta close--word">
      <div class="section-head--split">
        <div><h2 id="close-h">${close.h2}</h2><p class="t-lead">${close.line}</p></div>
        <a class="btn btn--primary" href="/#download">Download the betas${ARROW}</a>
      </div>
      <p class="close__word" aria-hidden="true">ramya ai</p>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          ${LOGO(top)}
          <p class="footer__lede">Local-first AI, built in India.</p>
        </div>
        <div class="span-2 footer__col"><h3>raminfer</h3><ul><li><a href="/raminfer">The engine</a></li><li><a href="/raminfer#bench">Benchmarks</a></li><li><a href="/#faq">Questions</a></li></ul></div>
        <div class="span-2 footer__col"><h3>ramharness</h3><ul><li><a href="/ramharness">Overview</a></li><li><a href="/ramharness#install">Install</a></li><li><a href="/signup">Early access list</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Code</h3><ul><li><a href="${GITHUB}">GitHub</a></li><li><a href="${GUIDE}">Guide</a></li><li><a href="${ISSUES}">Issues</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Company</h3><ul><li><a href="/about">About</a></li><li><a href="/contact">Contact</a></li></ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 ramya ai</span>
        <div class="socials"></div>
        <span class="credits">Product names and logos are trademarks of their owners</span>
      </div>
    </div>
  </div>`;
}
