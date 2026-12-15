/* the About and Contact pages' <main>, in the kit's markup (statement hero + one section). */
import { EMAIL, GITHUB, ISSUES, RELEASES } from "./chrome";

export const ABOUT_MAIN = `
  <section class="hero hero--statement" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div>
        <h1 id="hero-h">A small AI company in India building local-first tools</h1>
        <p class="hero__lead">ramya ai makes AI cheap enough to use every day: the routine work runs free on your own computer, and only the hard steps go to the cloud.</p>
        <div class="btn-row"><a class="btn btn--primary" href="${RELEASES}">Download the beta</a><a class="btn btn--secondary" href="/#products">See the products</a></div>
      </div>
      <dl class="hero__facts">
        <div><dt>Founded in</dt><dd>India</dd></div>
        <div><dt>Shipping</dt><dd>raminfer, open beta</dd></div>
        <div><dt>Next</dt><dd>ramharness, waitlist</dd></div>
        <div><dt>Source</dt><dd>On GitHub</dd></div>
      </dl>
    </div></div>
  </section>
  <section class="section" id="story" aria-labelledby="story-h">
    <div class="wrap">
      <div class="grid grid--top">
        <h2 class="span-5" id="story-h">Why ramya ai exists</h2>
        <div class="span-6 start-7 stack-5">
          <p class="t-lead">Agentic AI arrived priced like a luxury. Students lose access mid-assignment, freelancers run out of credits before the client work is done, and people everywhere get rate-limited at the worst moment.</p>
          <p>Most of what people ask an AI is routine, and a laptop can do that part for free. So we started with the engine: raminfer runs open models on ordinary hardware, faster than llama.cpp on the same machine.</p>
          <p>ramharness builds on it. Each task goes to the cheapest layer that can do it well, and sensitive steps wait for your approval.</p>
        </div>
      </div>
      <div class="grid principles">
        <article class="card m-nolift span-4"><h3>Keep the local engine free</h3><p>raminfer costs nothing to download or run. The cloud layer is priced for cost, not margin.</p></article>
        <article class="card m-nolift span-4"><h3>Keep your files on your machine</h3><p>Routine work never leaves the computer. Only steps you approve reach a cloud model.</p></article>
        <article class="card m-nolift span-4"><h3>Let you leave with your data</h3><p>Bring your own API keys and take your data with you whenever you like.</p></article>
      </div>
    </div>
  </section>`;

export const CONTACT_MAIN = `
  <section class="hero hero--statement" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div>
        <h1 id="hero-h">Contact the ramya ai team</h1>
        <p class="hero__lead">Feedback on the raminfer beta, partnerships, press or questions about ramharness. We read every email.</p>
        <div class="btn-row"><a class="btn btn--primary" href="${EMAIL}">Email the team</a><a class="btn btn--secondary" href="${ISSUES}">Open an issue on GitHub</a></div>
      </div>
      <dl class="hero__facts">
        <div><dt>Bugs in the beta</dt><dd>GitHub issues</dd></div>
        <div><dt>Everything else</dt><dd>Email</dd></div>
        <div><dt>Source code</dt><dd><a class="link" href="${GITHUB}">raminfer</a></dd></div>
        <div><dt>Based in</dt><dd>India</dd></div>
      </dl>
    </div></div>
  </section>`;
