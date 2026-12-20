/*
  a drawn picture of the ramharness desktop app (v0.3.0): projects and chats, a turn with tool
  steps, a diff and an approval, the files/changes/tasks panel. Its lines appear one by one when
  it scrolls into view (data-term, see fx.tsx). An illustration, not a screenshot.
*/
import { Terminal } from "./ui";

export function HarnessDesktop({ className = "" }: { className?: string }) {
  return (
    <div
      className={`hd ${className}`}
      data-term
      role="img"
      aria-label="The ramharness desktop app: a chat where the agent reads a file, edits it, asks approval to run the tests, and finishes in 9 seconds on a local model"
    >
      <div className="hd__bar" aria-hidden="true">
        <span className="px-term__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="hd__title">ramharness</span>
        <span className="hd__search">Ctrl+K</span>
      </div>
      <div className="hd__body" aria-hidden="true">
        <aside className="hd__side">
          <p className="hd__label">Projects</p>
          <span className="hd__item is-on">▸ ramya-site</span>
          <span className="hd__item">▸ raminfer</span>
          <span className="hd__item">▸ notes</span>
          <p className="hd__label">Chats</p>
          <span className="hd__item is-on">Fix the parser test</span>
          <span className="hd__item">Add a changelog</span>
          <span className="hd__item">Tidy the README</span>
          <span className="hd__gear">⚙ Settings</span>
        </aside>
        <div className="hd__main">
          <div className="hd__chips">
            <span className="hd__chip hd__chip--local">● raminfer · Qwen3.5-4B</span>
            <span className="hd__chip">workspace-write</span>
            <span className="hd__chip hd__chip--plan">Approvals on</span>
          </div>
          <div className="hd__ln hd__me" data-ln="100">
            The parser test fails on empty headers. Fix it.
          </div>
          <div className="hd__ln hd__step" data-ln="500">
            <b>Read</b> src/parse.rs <em>212 lines</em>
          </div>
          <div className="hd__ln hd__step" data-ln="300">
            <b>Edit</b> src/parse.rs <em className="hd__plus">+2</em> <em className="hd__minus">−1</em>
          </div>
          <div className="hd__ln hd__diff" data-ln="150">
            <span className="hd__del">- let name = line.split(&apos;:&apos;).next().unwrap();</span>
            <span className="hd__add">+ let Some(name) = line.split(&apos;:&apos;).next() else &#123;</span>
            <span className="hd__add">+     continue; &#125;;</span>
          </div>
          <div className="hd__ln hd__ask" data-ln="400">
            <p>
              Run <code>cargo test -p parser</code>?
            </p>
            <span className="hd__btns">
              <span className="hd__b hd__b--yes">Allow once</span>
              <span className="hd__b">Allow for this chat</span>
              <span className="hd__b hd__b--no">Deny</span>
            </span>
          </div>
          <div className="hd__ln hd__step hd__step--ok" data-ln="700">
            <b>Bash</b> cargo test -p parser <em>14 passed</em>
          </div>
          <div className="hd__ln hd__bot" data-ln="300">
            Fixed: empty header names are now skipped instead of panicking. All 14 parser tests pass.
          </div>
          <div className="hd__ln hd__done" data-ln="250">
            ✓ Worked 9s · 32.5k tokens
          </div>
          <div className="hd__input">Ask ramharness…</div>
        </div>
        <aside className="hd__panel">
          <p className="hd__tabs">
            <span>Files</span>
            <span className="is-on">Changes</span>
            <span>Tasks</span>
          </p>
          <span className="hd__file">
            src/parse.rs <em className="hd__plus">+2</em> <em className="hd__minus">−1</em>
          </span>
          <span className="hd__undo">↶ Undo</span>
        </aside>
      </div>
    </div>
  );
}

export function HarnessCli({ className = "" }: { className?: string }) {
  return (
    <Terminal
      className={className}
      title="ramharness"
      meta="PowerShell"
      label="The ramharness terminal UI on a local model: it searches for TODOs, reads a file, answers, and ends with Worked 9s, 32.5k tokens"
      lines={[
        { k: "cmd", t: "ramharness chat --provider raminfer" },
        { k: "dim", t: "ramharness v0.3.0 · raminfer · workspace-write" },
        { k: "out", html: '<span class="px-term__you">you</span> list the TODOs in src/', wait: 300 },
        { k: "tool", html: "<b>Grep</b> TODO src/ <em>6 matches</em>", wait: 400 },
        { k: "tool", html: "<b>Read</b> src/net/http.rs <em>4 hits</em>", wait: 300 },
        { k: "out", t: "6 TODOs: 4 in src/net/http.rs, 2 in src/cli.rs.", wait: 300 },
        { k: "ok", t: "✓ Worked 9s · 32.5k tokens", wait: 200 },
      ]}
    />
  );
}
