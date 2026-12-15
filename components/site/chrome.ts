/*
  the nav (nav-mega) and the footer (close-word + footer-dark) of the public site, as the
  kit's own markup (public/assets/system.css). `base` is "" on the home page and "/" on the
  inner pages, so every section link lands on the home page's section.
*/

export const GITHUB = "https://github.com/suyashkrishangarg/raminfer";
export const RELEASES = `${GITHUB}/releases`;
export const GUIDE = `${GITHUB}/blob/main/GUIDE.md`;
export const ISSUES = `${GITHUB}/issues`;
export const EMAIL = "mailto:ramya.ai.official@gmail.com";

const ARROW =
  '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
const CHEV =
  '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const LOGO = (href: string) =>
  `<a class="nav__logo" href="${href}"><img class="brand-mark" src="/ramya_logo_blackbg.png" width="28" height="28" alt="">ramya ai</a>`;

export function navHtml(base: "" | "/", current?: "about" | "contact", opts: { member?: boolean } = {}) {
  const top = base === "" ? "#top" : "/";
  const cur = (k: string) => (current === k ? ' aria-current="page"' : "");
  return `
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    ${LOGO(top)}
    <nav class="nav__links" aria-label="Main">
      <div class="nav__item">
        <a class="nav__link" href="${base}#engine">Engine ${CHEV}</a>
        <div class="nav__menu">
          <div class="wrap grid">
            <div class="menu-col span-3">
              <p class="t-label">Use it</p>
              <a href="${base}#engine">Chat window<span>Models and chat in a browser</span></a>
              <a href="${base}#features">App server<span>OpenAI, Anthropic, Ollama APIs</span></a>
              <a href="${base}#speed">Benchmarks<span>Measured against llama.cpp</span></a>
            </div>
            <div class="menu-col span-3">
              <p class="t-label">Get it</p>
              <a href="${RELEASES}/tag/v0.1.1">Release notes<span>What is in v0.1.1</span></a>
              <a href="${GUIDE}">Guide<span>Every step in plain words</span></a>
              <a href="${ISSUES}">Issues<span>Report a bug on GitHub</span></a>
            </div>
            <a class="menu-card span-3 start-10" href="${base}#features">
              <div class="panel">
                <div class="stage stage--fade-br"><div class="at-corner" style="--ax:24px;--ay:24px">
                  <div class="ui ui-notify" data-ui="notify">
                    <ul class="ui-notify__list" data-notify-list>
                      <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">DFlash drafting<time>new</time></span><span class="ui-note__body">Qwen3.5-4B code at 31.4 t/s</span></span></li>
                      <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Hugging Face sign-in<time>new</time></span><span class="ui-note__body">Private and gated models</span></span></li>
                    </ul>
                  </div>
                </div></div>
              </div>
              <span class="t-card">New in the beta</span>
              <span class="t-small muted">Drafting that doubles code speed</span>
            </a>
          </div>
        </div>
      </div>
      <div class="nav__item"><a class="nav__link" href="${base}#speed">Speed</a></div>
      <div class="nav__item"><a class="nav__link" href="${base}#products">Products</a></div>
      <div class="nav__item"><a class="nav__link" href="/about"${cur("about")}>About</a></div>
    </nav>
    <div class="nav__actions">
      ${opts.member ? '<a class="nav__link" href="/profile">Your spot</a>' : '<a class="nav__link" href="/signup">Waitlist</a>'}
      <a class="btn btn--primary" href="${RELEASES}">Download the beta</a>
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
        <a class="btn btn--primary" href="${RELEASES}">Download the beta${ARROW}</a>
      </div>
      <p class="close__word" aria-hidden="true">ramya ai</p>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          ${LOGO(top)}
          <p class="footer__lede">Local-first AI, built in India.</p>
        </div>
        <div class="span-2 footer__col"><h3>Engine</h3><ul><li><a href="${base}#engine">Chat window</a></li><li><a href="${base}#speed">Benchmarks</a></li><li><a href="${base}#faq">Questions</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Products</h3><ul><li><a href="${base}#products">All products</a></li><li><a href="/signup">ramharness waitlist</a></li></ul></div>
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
