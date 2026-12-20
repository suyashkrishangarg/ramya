/*
  the words and figures of the public site. raminfer numbers come from its README and progress
  notes (measured on an i5-13420H laptop with 16 GB of DDR5); ramharness facts come from its README
  and the v0.3.0 release notes. Nothing here is invented: change a figure only with its source.
*/
import type { IconName } from "./pixel-icon";

export const BENCH: { model: string; test: string; ours: number; theirs: number; unit: string; lowerIsBetter?: boolean }[] = [
  { model: "Qwen3.6-35B-A3B", test: "MoE larger than RAM · prefill 64", ours: 46.18, theirs: 9.62, unit: "t/s" },
  { model: "Qwen3-30B-A3B", test: "MoE larger than RAM · prefill 64", ours: 64.56, theirs: 9.77, unit: "t/s" },
  { model: "Ternary Bonsai 27B", test: "PQ2_0 · generation", ours: 8.45, theirs: 3.82, unit: "t/s" },
  { model: "Qwen3.5-4B", test: "Q4_K_M · prefill 512", ours: 84.24, theirs: 56.18, unit: "t/s" },
  { model: "Qwen3-0.6B", test: "Q8_0 · model load", ours: 404, theirs: 3482, unit: "ms", lowerIsBetter: true },
];

export const PROOF: { to: number; decimals: number; prefix?: string; suffix: string; label: string }[] = [
  { to: 4.8, decimals: 1, suffix: "×", label: "prefill on a 35B model larger than RAM" },
  { to: 50, decimals: 0, prefix: "+", suffix: "%", label: "prefill on Qwen3.5-4B" },
  { to: 8.6, decimals: 1, suffix: "×", label: "faster model load" },
  { to: 2.2, decimals: 1, suffix: "×", label: "generation on Ternary Bonsai 27B" },
];

export const RAMINFER_FEATURES: { icon: IconName; title: string; body: string }[] = [
  { icon: "window", title: "A chat window in your browser", body: "Run raminfer web. The Models window lists what is on disk and marks what fits your memory." },
  { icon: "plug", title: "Serves your OpenAI and Ollama apps", body: "Point an app at 127.0.0.1:8080. OpenAI, Anthropic and Ollama APIs, with tools, JSON and pictures." },
  { icon: "pick", title: "Models larger than your RAM", body: "A 35 GB MoE model answers on a 16 GB laptop, its experts streamed from the SSD." },
  { icon: "bolt", title: "Drafts ahead, same answer", body: "DFlash guesses 16 tokens ahead: Qwen3.5-4B writes code at 31.4 t/s instead of 14.1." },
];

export const HARNESS_FEATURES: { icon: IconName; title: string; body: string }[] = [
  { icon: "route", title: "Any model, with routing", body: "Local and cloud behind one interface: fallback chains, escalation to a stronger model, a cheap summarizer." },
  { icon: "lock", title: "A sandbox for every command", body: "AppContainer and MXC on Windows, bubblewrap on Linux, Seatbelt on macOS. Network off until you allow it." },
  { icon: "scroll", title: "A log you can replay", body: "Every step goes to a durable event log. Crash recovery never re-runs a tool. Checkpoints and rewind." },
  { icon: "heart", title: "Claude Code compatible", body: "Its skills, hooks (34 events), plugins, slash commands, custom agents and MCP servers work unchanged." },
  { icon: "people", title: "Subagents and teams", body: "Hand work to subagents or a whole agent team. Run a session in its own git worktree with --worktree." },
  { icon: "rewind", title: "Plan mode and undo", body: "Shift+Tab to plan first, then “Carry out this plan”. Rewind the workspace to any checkpoint." },
  { icon: "term", title: "Steer while it works", body: "Type during a turn and the agent reads it at its next step. Esc interrupts." },
  { icon: "chip", title: "Context that lasts", body: "A cache-stable prompt and four ways to free context: notes, auto-clearing, output caps and compaction." },
  { icon: "plug", title: "Embeddable", body: "A JSON-RPC server over stdio, pipes, TCP, HTTP+SSE or WebSocket, with Python and TypeScript SDKs." },
];

export const PROVIDERS: { id: string; key: string; model: string; local?: boolean }[] = [
  { id: "raminfer", key: "none", model: "the loaded model", local: true },
  { id: "ollama", key: "none", model: "qwen3.5:4b", local: true },
  { id: "nim", key: "NVIDIA_API_KEY", model: "nemotron-3.5-super-vl-120b-a12b" },
  { id: "gemini", key: "GEMINI_API_KEY", model: "gemini-3.5-flash-lite" },
  { id: "openai", key: "OPENAI_API_KEY", model: "gpt-5.5" },
  { id: "openrouter", key: "OPENROUTER_API_KEY", model: "openrouter/auto" },
  { id: "compatible", key: "RAMHARNESS_COMPATIBLE_API_KEY", model: "any OpenAI-compatible API" },
];

export const COMMANDS: [string, string][] = [
  ["ramharness chat", "The terminal UI. Enter sends and steers, Esc interrupts, Shift+Tab plans."],
  ["ramharness run \"…\"", "One turn for scripts and CI; --json prints NDJSON events."],
  ["ramharness serve", "The JSON-RPC server the desktop app, editors and SDKs talk to."],
  ["ramharness rewind", "Put the workspace back to a checkpoint."],
  ["ramharness sessions", "List sessions; log ID --full replays exactly what the model saw."],
  ["ramharness mcp", "Add MCP servers, or well-known connectors by name."],
  ["ramharness doctor", "Check the sandbox, shells and keys."],
];

export const COMPARE: { row: string; cells: string[] }[] = [
  { row: "Models from many providers, local and cloud", cells: ["yes", "Claude", "OpenAI first", "Gemini", "yes"] },
  { row: "Fallback, escalation and a summarizer model", cells: ["yes", "fallback model", "—", "—", "—"] },
  { row: "Claude Code's skills, hooks and plugins", cells: ["yes", "yes", "—", "own format", "own format"] },
  { row: "Agent teams", cells: ["yes", "yes", "—", "—", "—"] },
  { row: "Self-tuning per model (evolve)", cells: ["yes", "—", "—", "—", "—"] },
  { row: "IDE extension", cells: ["VS Code", "yes", "yes", "yes", "yes"] },
];
export const COMPARE_COLS = ["ramharness", "Claude Code", "Codex CLI", "Gemini CLI", "OpenCode"];

export const FAQ: [string, string][] = [
  ["Are the betas free?", "Yes. raminfer and ramharness are free to download and run. raminfer needs no account; ramharness needs either a local model or your own API key for a cloud one."],
  ["Will raminfer run on my computer?", "Windows 10 or 11, or Linux, on a 64-bit Intel or AMD processor with AVX2. Macs are not supported yet. No graphics card is needed."],
  ["Which systems does ramharness support?", "The one-click installer is for Windows 10 and 11 (x64) and gives you the desktop app and the ramharness command. On Linux and macOS, build the CLI from source with Rust."],
  ["Does anything I type go online?", "With raminfer, no: the model runs on your processor. With ramharness, only the steps you send to a cloud provider leave your machine, and the network stays off for commands until you allow it."],
  ["Windows warned me about the installer.", "The ramharness installer is not code-signed yet, so SmartScreen may ask. Choose More info, then Run anyway. It installs for your user only, without admin rights."],
  ["How do I report a bug?", "Open an issue on the project's GitHub with the command you ran. For raminfer, add what raminfer probe prints; for ramharness, what ramharness doctor prints."],
];

export const MARQUEE = [
  "runs on your cpu",
  "35B on 16 GB of RAM",
  "any model, local or cloud",
  "a sandbox for every command",
  "a log you can replay",
  "claude code skills work as-is",
  "no account for raminfer",
  "built in india",
];
