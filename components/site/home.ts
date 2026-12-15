/*
  the home page's <main>, as the taste kit's markup.
  plan (software, 1440x900 screens):
    hero      split: the words left; the hero frame right holds the page's one effect
              (gradient-mesh) and a terminal running `raminfer bench`            1 screen
    #engine   app-frame: the Models window beside a chat with a local model      1 screen
    #speed    the benchmark table and the four proof figures (moment: counter-rolls)  1 screen
    #features features-2x2: server hub diagram, memory toggles, Hugging Face
              search, DFlash stat on the one painted panel                        2 screens
    #vision   the statement (moment: liquid-type)                                 1 screen
    #products dark-band (ground-inverse): the three products beside the hybrid
              lanes diagram                                                        1 screen
    #faq      questions, every answer open                                         1 screen
    footer    close-word + footer-dark                                             1 screen
  every figure comes from the raminfer README and progress.md (measured on an
  i5-13420H laptop with 16 GB of DDR5); nothing here is invented.
*/
import { GITHUB, GUIDE, RELEASES, EMAIL } from "./chrome";

const ARROW =
  '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
const TICK =
  '<svg class="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>';

const termStep = (path: string, n: string, t: string) =>
  `<div class="ui-term__ln ui-term__log" data-term-out data-term-step>${TICK}<span class="ui-term__path">${path}</span><span class="ui-term__n">${n}</span><span class="ui-term__t">${t}</span></div>`;

const HERO = `
  <section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>raminfer v0.1.1 is in open beta</p>
        <h1 id="hero-h">Local AI engine for the laptop you own</h1>
        <p class="hero__lead">raminfer runs open language models on your own processor, up to 35B parameters on 16 GB of RAM. Nothing you type leaves the computer.</p>
        <div class="btn-row"><a class="btn btn--primary" href="${RELEASES}">Download the beta${ARROW}</a><a class="btn btn--secondary" href="${GITHUB}">Read the source</a></div>
      </div>
      <div class="hero__media hero__media--ui span-6 start-7" data-fx="gradient-mesh" data-fx-seed="41" data-fx-palette='{"bg":"#d9ccb7","surface":"#e9e0d2","ink":"#2a2622","accent":"#a8794a"}'>
        <div class="stage"><div class="at-rise fit" style="--fit-max:540px;--ax:max(32px, 50% - 270px);--ay:72px" data-ui-loop>
          <div class="ui ui-panel ui-term" data-ui="terminal-run" role="img" aria-label="A terminal running raminfer bench: Qwen3.5-0.8B prefills 514.9 tokens a second and decodes 67.5; Qwen3.5-4B prefills 84.2 and decodes 14.1, on an i5-13420H laptop">
            <div class="ui-term__head">
              <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="ui-term__title">raminfer</span>
              <span class="ui-meta">PowerShell</span>
              <span class="ui-spacer"></span>
              <span class="ui-chip ui-chip--plain ui-term__branch">v0.1.1</span>
            </div>
            <div class="ui-term__screen" data-term-screen>
              <div class="ui-term__track" data-term-track>
                <div class="ui-term__ln ui-term__cmd"><span class="ui-term__cwd">~</span><span class="ui-term__sig">&gt;</span><span class="ui-term__typed" data-term-cmd>raminfer bench</span></div>
                <div class="ui-term__ln ui-term__meter" data-term-out data-term-meter><span class="ui-term__bar" style="--p:1"><i></i></span><span class="ui-term__count" data-term-count>4 of 4 runs</span></div>
                ${termStep("Qwen3.5-0.8B prefill", "514.9 t/s", "pp512")}
                ${termStep("Qwen3.5-0.8B decode", "67.5 t/s", "tg128")}
                ${termStep("Qwen3.5-4B prefill", "84.2 t/s", "pp512")}
                ${termStep("Qwen3.5-4B decode", "14.1 t/s", "tg128")}
                <div class="ui-term__ln ui-term__gap" data-term-out aria-hidden="true"></div>
                <div class="ui-term__ln ui-term__sum" data-term-out><span class="ui-term__key">CPU</span><span class="ui-term__val">i5-13420H</span><span class="ui-term__dim">(4P + 4E)</span></div>
                <div class="ui-term__ln ui-term__sum" data-term-out><span class="ui-term__key">Memory</span><span class="ui-term__val">16 GB DDR5</span><span class="ui-term__dim">(no GPU)</span></div>
                <div class="ui-term__ln ui-term__done" data-term-out data-term-done><span class="ui-term__ok"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.3 2.4 2.4 4.6-5"/></svg></span><b>Done</b><span class="ui-term__dim">4 runs on the CPU</span></div>
                <div class="ui-term__ln ui-term__cmd" data-term-next><span class="ui-term__cwd">~</span><span class="ui-term__sig">&gt;</span><span class="ui-term__typed"></span><i class="ui-term__caret" aria-hidden="true"></i></div>
              </div>
            </div>
          </div>
        </div></div>
        <div class="ly-float">
          <div class="ly-float__row"><span class="ly-live">Measured</span><span>16 GB laptop</span></div>
          <div class="ly-float__title">Qwen3.5-4B prefill 50% faster than llama.cpp</div>
        </div>
      </div>
    </div></div>
  </section>`;

const row = (av: string, tone: number, who: string, sub: string, st: string, stClass: string, arch: string) =>
  `<li class="ui-win__row" data-row><span class="ui-avatar" data-tone="${tone}">${av}</span><span class="ui-win__who">${who}</span><span class="ui-win__sub">${sub}</span><span class="ui-win__st${stClass}" data-st>${st}</span><span class="ui-win__age">${arch}</span></li>`;

const ENGINE = `
  <section class="section" id="engine" aria-labelledby="engine-h">
    <div class="wrap">
      <div class="grid grid--top">
        <h2 class="span-5" id="engine-h">Every model on your PC, in one window</h2>
        <div class="span-6 start-7 stack-4">
          <p class="t-lead">Run <code>raminfer web</code> and a chat page opens in your browser. Its Models window lists the files on disk, marks what fits your memory and fetches more from Hugging Face.</p>
          <p><a class="link" href="${GUIDE}">Read the guide</a></p>
        </div>
      </div>
      <div class="ui app fill" role="img" aria-label="The raminfer web page: a list of ten models on this PC beside a chat with Qwen3.5-4B, answering a question about a linker error at 14.1 tokens a second" data-ui-pause-host>
        <div class="app__pane app__pane--list">
          <div class="ui ui-panel ui-win" data-ui="window" data-open="Fits" data-work="Loading" data-done="Loaded">
            <div class="ui-win__bar">
              <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="ui-win__crumb">raminfer <i>/</i> <b>Models</b></span>
              <span class="ui-spacer"></span>
              <span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Search</span><span class="ui-kbd">/</span></span>
            </div>
            <div class="ui-win__body">
              <nav class="ui-win__side" aria-hidden="true">
                <span class="ui-win__nav is-on"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 3.5h11v7h-11z"/><path d="M5.5 13.5h5"/></svg>Local<em>10</em></span>
                <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7"/><path d="M3 13.5h10"/></svg>Downloads<em>1</em></span>
                <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg>Search</span>
                <span class="ui-win__label">Kinds</span>
                <span class="ui-win__nav"><span class="ui-win__hash">#</span>Vision</span>
                <span class="ui-win__nav"><span class="ui-win__hash">#</span>MoE</span>
              </nav>
              <div class="ui-win__main">
                <div class="ui-win__cols" aria-hidden="true"><span>Model</span><span>File</span><span>Memory</span><span>Arch</span></div>
                <ul class="ui-win__rows">
                  ${row("4B", 1, "Qwen3.5-4B", "Q4_K_M, with vision", "Loaded", " is-done", "qwen35")}
                  ${row("08", 3, "Qwen3.5-0.8B", "Q8_0, with vision", "Fits", "", "qwen35")}
                  ${row("9B", 4, "Qwen3.5-9B", "Q4_K_M", "Fits", "", "qwen35")}
                  ${row("8B", 2, "Qwen3-8B", "Q4_K_M", "Fits", "", "qwen3")}
                  ${row("27", 5, "Ternary Bonsai 27B", "PQ2_0, 2-bit", "Fits", "", "qwen35")}
                  ${row("3B", 3, "Nanbeige4.3-3B", "BF16", "Fits", "", "nanbeige")}
                  ${row("35", 1, "Qwen3.6-35B-A3B", "UD-Q4_K_M, MoE", "From SSD", " is-you", "qwen35moe")}
                  ${row("30", 4, "Qwen3-30B-A3B", "Q4_K_M, MoE", "From SSD", " is-you", "qwen3moe")}
                  ${row("IN", 2, "Inkling-2-Mini", "NVFP4, MoE", "From SSD", " is-you", "inkling2")}
                  ${row("Q4", 5, "Qwen4-35B-A3B", "UD-Q4_K_M, MoE", "From SSD", " is-you", "qwen4exp")}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="app__pane app__pane--open" data-ui-loop>
          <div class="ui ui-panel ui-chat" data-ui="chat">
            <div class="ui-head">
              <span class="ui-agent" aria-hidden="true"></span>
              <div class="ui-title">Qwen3.5-4B</div>
              <span class="ui-chat__online">On this PC</span>
              <span class="ui-spacer"></span>
            </div>
            <div class="ui-chat__body">
              <div class="ui-chat__day">Today, 21:14</div>
              <div class="ui-msg ui-msg--me"><span class="ui-msg__text">Summarise this build log in one line.</span></div>
              <div class="ui-msg ui-msg--bot"><span class="ui-agent ui-msg__av" aria-hidden="true"></span><span class="ui-msg__col"><span class="ui-chat__answer">The release build stops at link time: one function is declared but never defined.</span></span></div>
              <div class="ui-msg ui-msg--me"><span class="ui-msg__text">Which file calls it?</span></div>
              <div class="ui-msg ui-msg--bot"><span class="ui-agent ui-msg__av" aria-hidden="true"></span><span class="ui-msg__col"><span class="ui-chat__answer"><b>src/net/http.cpp</b>, line 88, inside read_request().</span></span></div>
              <div class="ui-msg ui-msg--me" data-chat-q><span class="ui-msg__text">Why does it say LNK2019?</span></div>
              <div class="ui-msg ui-msg--bot" data-chat-a>
                <span class="ui-agent ui-msg__av" aria-hidden="true"></span>
                <span class="ui-msg__col">
                  <span class="ui-chat__typing" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span class="ui-chat__answer">The linker found a call to <b>parse_header()</b> but no body for it. Add its .cpp file to the build, or link the library that has it.</span>
                  <span class="ui-chat__srcs"><span class="ui-chat__src"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8.5 2 4 9h4l-.5 5L12 7H8z"/></svg>14.1 t/s on the CPU</span><span class="ui-chat__src"><svg class="ui-icon" viewBox="0 0 16 16"><rect x="3.5" y="7" width="9" height="6.5" rx="1"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>Nothing sent online</span></span>
                </span>
              </div>
              <div class="ui-msg ui-msg--me"><span class="ui-msg__text">That fixed it, thanks.</span></div>
            </div>
            <div class="ui-chat__input"><span class="ui-chat__ph">Ask Qwen3.5-4B</span><span class="ui-chat__send" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>
          </div>
        </div>
      </div>
    </div>
  </section>`;

const bench = (model: string, test: string, ours: string, theirs: string) =>
  `<div class="bench__row" role="row"><span role="cell">${model}</span><span role="cell">${test}</span><span role="cell" class="bench__ours">${ours}</span><span role="cell">${theirs}</span></div>`;

const SPEED = `
  <section class="section" id="speed" aria-labelledby="speed-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="speed-h">Faster than llama.cpp on the same laptop. <span class="muted">Measured back to back on an i5-13420H with 16 GB of RAM.</span></h2>
      </div>
      <div class="bench" role="table" aria-label="raminfer against llama.cpp, tokens a second unless marked">
        <div class="bench__row bench__head" role="row"><span role="columnheader">Model</span><span role="columnheader">Test</span><span role="columnheader">raminfer</span><span role="columnheader">llama.cpp</span></div>
        ${bench("Qwen3.6-35B-A3B, MoE larger than RAM", "Prefill, 64 tokens", "46.18 t/s", "9.62 t/s")}
        ${bench("Qwen3-30B-A3B, MoE larger than RAM", "Prefill, 64 tokens", "64.56 t/s", "9.77 t/s")}
        ${bench("Ternary Bonsai 27B, PQ2_0", "Generation", "8.45 t/s", "3.82 t/s")}
        ${bench("Qwen3.5-4B, Q4_K_M", "Prefill, 512 tokens", "84.24 t/s", "56.18 t/s")}
        ${bench("Qwen3-0.6B, Q8_0", "Model load", "404 ms", "3,482 ms")}
      </div>
      <div class="grid proof" data-moment="counter-rolls">
        <div class="span-3"><p class="t-stat">4.8&times;</p><p>prefill on a 35B model larger than RAM</p></div>
        <div class="span-3"><p class="t-stat">+50%</p><p>prefill on Qwen3.5-4B</p></div>
        <div class="span-3"><p class="t-stat">8.6&times;</p><p>faster model load</p></div>
        <div class="span-3"><p class="t-stat">2.2&times;</p><p>generation on Ternary Bonsai 27B</p></div>
      </div>
    </div>
  </section>`;

const FEATURES = `
  <section class="section g2" id="features" aria-labelledby="features-h">
    <div class="wrap">
      <div class="group">
        <div class="section-head">
          <h2 id="features-h">One download for chat, apps and models. <span class="muted">All of it works offline once a model is on disk.</span></h2>
        </div>
        <div class="grid">
          <article class="card card--row m-nolift span-6">
            <h3>Serves your OpenAI and Ollama apps</h3>
            <p>Point an app at 127.0.0.1:8080. Tools, JSON output and pictures work as they do online.</p>
            <div class="panel panel--flush">
              <div class="dg" data-diagram='{"layout":"hub","alt":"raminfer serve answers apps built for the OpenAI, Anthropic and Ollama APIs.","center":{"label":"raminfer serve"},"spokes":[{"label":"OpenAI SDK","icon":"openai"},{"label":"Anthropic SDK","icon":"anthropic"},{"label":"Ollama apps","icon":"ollama"}]}'></div>
            </div>
          </article>
          <article class="card card--row m-nolift span-6">
            <h3>Runs models larger than your RAM</h3>
            <p>A 35 GB Qwen4 model answers on a 16 GB laptop, its experts streamed from the SSD.</p>
            <div class="panel panel--flush">
              <div class="stage stage--fade-b"><div class="at-right to-edge" style="--ax:32px;--ay:40px">
                <div class="ui ui-panel ui-toggles" data-ui="toggles">
                  <div class="ui-head">
                    <svg class="ui-icon ui-toggles__ico" viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="4" width="11" height="8" rx="1"/><path d="M5 4V2.5M8 4V2.5M11 4V2.5M5 13.5V12M8 13.5V12M11 13.5V12"/></svg>
                    <div class="ui-title">Memory</div>
                    <span class="ui-spacer"></span>
                    <div class="ui-meta" data-tg-count>3 of 4 on</div>
                  </div>
                  <ul class="ui-toggles__list">
                    <li class="ui-tg"><span class="ui-tg__text"><span class="ui-tg__label">Stream experts from the SSD</span><span class="ui-tg__sub">For MoE models over your RAM</span></span><button class="ui-switch is-on" type="button" role="switch" aria-checked="true" aria-label="Stream experts from the SSD" tabindex="-1"><i></i></button></li>
                    <li class="ui-tg"><span class="ui-tg__text"><span class="ui-tg__label">Store chat memory in 8 bits</span><span class="ui-tg__sub">56% of the memory, same speed</span></span><button class="ui-switch is-on" type="button" role="switch" aria-checked="true" aria-label="Store chat memory in 8 bits" tabindex="-1"><i></i></button></li>
                    <li class="ui-tg"><span class="ui-tg__text"><span class="ui-tg__label">Keep 2 GB of chats in RAM</span><span class="ui-tg__sub">Other conversations resume at once</span></span><button class="ui-switch is-on" type="button" role="switch" aria-checked="true" aria-label="Keep 2 GB of chats in RAM" tabindex="-1"><i></i></button></li>
                    <li class="ui-tg"><span class="ui-tg__text"><span class="ui-tg__label">Use the GPU through Vulkan</span><span class="ui-tg__sub">Intel, AMD and NVIDIA</span></span><button class="ui-switch" type="button" role="switch" aria-checked="false" aria-label="Use the GPU through Vulkan" tabindex="-1"><i></i></button></li>
                  </ul>
                </div>
              </div></div>
            </div>
          </article>
        </div>
      </div>
      <div class="grid">
        <article class="card card--row m-nolift span-6">
          <h3>Downloads any model on Hugging Face</h3>
          <p>Type pull and a name. Downloads resume after a dropped line.</p>
          <div class="panel panel--flush">
            <div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:420px;--ax:max(24px, 50% - 210px);--ay:48px;--ay-sm:24px">
              <div class="ui ui-panel ui-search" data-ui="search">
                <div class="ui-search__field">
                  <svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg>
                  <span class="ui-search__q"><span data-search-q>qwen3.5 4b gguf</span><i class="ui-search__caret"></i></span>
                  <kbd class="ui-search__kbd">/</kbd>
                </div>
                <div class="ui-search__group">Hugging Face</div>
                <ul class="ui-search__list" data-search-list><li class="ui-search__row is-sel"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7"/><path d="M3 13.5h10"/></svg></span><span class="ui-search__t">unsloth/<b>Qwen3.5-4B-GGUF</b></span><span class="ui-search__m">Q4_K_M</span></li><li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7"/><path d="M3 13.5h10"/></svg></span><span class="ui-search__t">unsloth/<b>Qwen3.5-4B-GGUF</b></span><span class="ui-search__m">Q5_K_M</span></li><li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7"/><path d="M3 13.5h10"/></svg></span><span class="ui-search__t">unsloth/<b>Qwen3.5-4B-GGUF</b></span><span class="ui-search__m">Q6_K</span></li><li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7"/><path d="M3 13.5h10"/></svg></span><span class="ui-search__t">unsloth/<b>Qwen3.5-4B-GGUF</b></span><span class="ui-search__m">Q8_0</span></li><li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7"/><path d="M3 13.5h10"/></svg></span><span class="ui-search__t">unsloth/<b>Qwen3.5-4B-GGUF</b></span><span class="ui-search__m">BF16</span></li></ul>
                <div class="ui-search__foot"><span><kbd>&uarr;</kbd><kbd>&darr;</kbd> to move</span><span><kbd>Enter</kbd> to download</span></div>
              </div>
            </div></div>
          </div>
        </article>
        <article class="card card--row m-nolift span-6">
          <h3>Drafts ahead with the same answer</h3>
          <p>A small drafter guesses 16 tokens ahead and the model checks them at once.</p>
          <div class="panel panel--flush" data-fx="painterly-landscape" data-fx-seed="7" data-fx-palette='{"bg":"#a3b0b6","accent":"#c49a6c"}' data-fx-params='{"blur":1,"brush":0.35,"slope":0,"hillY":0.3,"horizon":0.62,"drift":0,"speed":0}'>
            <div class="stage stage--fade-b"><div class="at-corner" style="--ax:32px;--ay:40px">
              <div class="ui ui-panel ui-stat" data-ui="stat" data-from="14" data-to="31" data-suffix=" t/s">
                <div class="ui-stat__head">
                  <div class="ui-stat__top">
                    <span class="ui-stat__label">Qwen3.5-4B writing code</span>
                    <span class="ui-stat__range">DFlash on</span>
                  </div>
                  <div class="ui-stat__line">
                    <span class="ui-stat__num" data-stat-num>31.4 t/s</span>
                    <span class="ui-chip ui-chip--plain ui-stat__delta"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 9.5v-7M3 5.5l3-3 3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>2.2&times;</span>
                    <span class="ui-stat__sub">vs. 14.1 without drafting</span>
                  </div>
                </div>
                <div class="ui-stat__chart">
                  <svg class="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                    <path class="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400"/>
                    <path class="ui-stat__cover" fill-rule="evenodd" d=""/>
                    <g class="ui-stat__bars"><rect rx="3" x="0.00" y="40" width="21.14" height="80"/><rect rx="3" x="29.14" y="30" width="21.14" height="90"/><rect rx="3" x="58.29" y="44" width="21.14" height="76"/><rect rx="3" x="87.43" y="26" width="21.14" height="94"/><rect rx="3" x="116.57" y="36" width="21.14" height="84"/><rect rx="3" x="145.71" y="22" width="21.14" height="98"/><rect rx="3" x="174.86" y="33" width="21.14" height="87"/><rect rx="3" x="204.00" y="28" width="21.14" height="92"/><rect rx="3" x="233.14" y="38" width="21.14" height="82"/><rect rx="3" x="262.29" y="24" width="21.14" height="96"/><rect rx="3" x="291.43" y="31" width="21.14" height="89"/><rect rx="3" x="320.57" y="20" width="21.14" height="100"/><rect rx="3" x="349.71" y="27" width="21.14" height="93"/><rect rx="3" x="378.86" y="18" width="21.14" height="102"/></g>
                  </svg>
                  <div class="ui-stat__axis" aria-hidden="true"><span>Prompt 1</span><span>Prompt 7</span><span>Prompt 14</span></div>
                </div>
              </div>
            </div></div>
          </div>
        </article>
      </div>
    </div>
  </section>`;

const VISION = `
  <section class="section" id="vision" aria-labelledby="vision-h">
    <div class="wrap">
      <h2 class="statement mo-lt__type" id="vision-h" data-moment="liquid-type">Routine AI work belongs on your PC</h2>
      <div class="grid vision-row">
        <p class="statement__lead t-lead span-6">That is the idea behind ramya ai. Most of what people ask an AI is routine, and it should not need a cloud subscription. raminfer is the engine that runs it at home.</p>
        <ul class="vision-facts span-6 start-7">
          <li><span class="ic ic-mask ic-24 ic-accent" style="-webkit-mask-image:url(/assets/icons/ui-cpu.svg);mask-image:url(/assets/icons/ui-cpu.svg)" aria-hidden="true"></span><span><b>Routine steps</b> run on your processor, free</span></li>
          <li><span class="ic ic-mask ic-24 ic-accent" style="-webkit-mask-image:url(/assets/icons/ui-cloud.svg);mask-image:url(/assets/icons/ui-cloud.svg)" aria-hidden="true"></span><span><b>Hard steps</b> go to a cloud model you choose</span></li>
          <li><span class="ic ic-mask ic-24 ic-accent" style="-webkit-mask-image:url(/assets/icons/ui-user-check.svg);mask-image:url(/assets/icons/ui-user-check.svg)" aria-hidden="true"></span><span><b>Sensitive steps</b> wait for your approval</span></li>
        </ul>
      </div>
    </div>
  </section>`;

const PRODUCTS = `
  <section class="section ground-inverse" style="--hm: 2" id="products" aria-labelledby="products-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5">
          <h2 id="products-h">Our products, from beta to idea</h2>
          <ul class="products">
            <li><p class="t-label">Open beta</p><h3>raminfer</h3><p>The local engine: chat, apps and models on your own computer, free for Windows and Linux.</p><a class="link" href="${RELEASES}/tag/v0.1.1">Read the release notes</a></li>
            <li><p class="t-label">Waitlist open</p><h3>ramharness</h3><p>The agent harness: routine steps run on raminfer, and only the hard ones go to a low-cost cloud model.</p><a class="link" href="/signup">Join the ramharness waitlist</a></li>
            <li><p class="t-label">Idea stage</p><h3>Ramya Flow</h3><p>Video and animation from a written description. Members of the ramharness waitlist get early access.</p></li>
          </ul>
        </div>
        <div class="frame frame--split frame--diagram span-6 start-7">
          <div class="dg" data-diagram='{"layout":"lanes","alt":"ramharness takes your task, runs routine steps on raminfer for free, sends hard steps to a cloud model and asks your approval before anything sensitive.","input":{"label":"Task","icon":"ui:message-square","sub":"Typed or timed"},"core":{"label":"ramharness","icon":"ui:route"},"lanes":[{"label":"Your PC","icon":"ui:cpu","done":true,"sub":"raminfer, free"},{"label":"Cloud","icon":"ui:cloud","done":true,"sub":"Hard steps only"},{"label":"You","icon":"ui:user-check","done":true,"sub":"Approve sensitive steps"}]}'></div>
        </div>
      </div>
    </div>
  </section>`;

const FAQ_ITEMS: [string, string][] = [
  ["Is the beta free?", "Yes. Download the zip from GitHub and run it. There is no account and no usage limit."],
  ["Will it run on my computer?", "Windows 10 or 11, or Linux, on a 64-bit Intel or AMD processor with AVX2. Macs are not supported yet."],
  ["Does anything I type go online?", "No. The model runs on your processor. The only traffic is a model download you start yourself."],
  ["Do I need a graphics card?", "No, it is built for the CPU. A Vulkan or NVIDIA card speeds up long prompts; NVIDIA support is still early."],
  ["How do I report a bug?", "Open an issue on GitHub with the command you ran and what raminfer probe prints."],
];

export const FAQ_DATA = FAQ_ITEMS;

const FAQ = `
  <section class="section" style="--hm: 2" id="faq" aria-labelledby="faq-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 stack-4">
          <h2 id="faq-h">Questions</h2>
          <p class="t-lead">About the beta, your computer and your data.</p>
          <p><a class="link" href="${EMAIL}">Email the team</a></p>
          <div class="probe">
            <div class="ui ui-panel ui-term" data-ui="terminal-run" role="img" aria-label="raminfer probe on an i5-13420H laptop: AVX2 and AVX-VNNI found, 16 GB of RAM, Intel UHD Graphics through Vulkan">
              <div class="ui-term__head"><span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="ui-term__title">raminfer</span><span class="ui-meta">PowerShell</span><span class="ui-spacer"></span></div>
              <div class="ui-term__screen" data-term-screen>
                <div class="ui-term__track" data-term-track>
                  <div class="ui-term__ln ui-term__cmd"><span class="ui-term__cwd">~/raminfer</span><span class="ui-term__sig">&gt;</span><span class="ui-term__typed" data-term-cmd>raminfer probe</span></div>
                  <div class="ui-term__ln ui-term__meter" data-term-out data-term-meter><span class="ui-term__bar" style="--p:1"><i></i></span><span class="ui-term__count" data-term-count>4 of 4 checks</span></div>
                  ${termStep("CPU i5-13420H", "4P + 4E", "ok")}
                  ${termStep("AVX2, AVX-VNNI", "found", "ok")}
                  ${termStep("RAM", "16 GB", "ok")}
                  ${termStep("GPU Intel UHD", "Vulkan", "ok")}
                  <div class="ui-term__ln ui-term__done" data-term-out data-term-done><span class="ui-term__ok"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.3 2.4 2.4 4.6-5"/></svg></span><b>Done</b><span class="ui-term__dim">4 checks passed</span></div>
                  <div class="ui-term__ln ui-term__cmd" data-term-next><span class="ui-term__cwd">~/raminfer</span><span class="ui-term__sig">&gt;</span><span class="ui-term__typed"></span><i class="ui-term__caret" aria-hidden="true"></i></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="faq span-6 start-7">
          ${FAQ_ITEMS.map(([q, a]) => `<div class="faq__item"><h3>${q}</h3><p>${a}</p></div>`).join("\n          ")}
        </div>
      </div>
    </div>
  </section>`;

export const HOME_MAIN = [HERO, ENGINE, SPEED, FEATURES, VISION, PRODUCTS, FAQ].join("\n");

