/*
  the words and figures of the public site. Every number comes from the raminfer README (measured
  back to back on an i5-13420H laptop: 4 performance + 4 efficiency cores, 16 GiB of DDR5-4800, an
  NVMe SSD and no graphics card beyond the built-in Intel UHD) or from the ramharness README and its
  v0.3.0 to v0.10.0 releases. Change a figure only together with its source.
*/
import type { IconName } from "./pixel-icon";

export const MACHINE = "i5-13420H laptop · 16 GB DDR5 · no GPU";

/** prefill and generation, tokens per second unless `unit` says otherwise */
export const BENCH: {
  model: string;
  note: string;
  ours: number;
  theirs: number;
  unit: string;
  delta: string;
  lowerIsBetter?: boolean;
}[] = [
  { model: "Qwen3.6-35B-A3B", note: "MoE larger than RAM · prefill", ours: 46.18, theirs: 9.62, unit: "t/s", delta: "4.8×" },
  { model: "Qwen3-30B-A3B", note: "MoE larger than RAM · prefill", ours: 64.56, theirs: 9.77, unit: "t/s", delta: "6.6×" },
  { model: "Ternary Bonsai 27B", note: "PTQ1_0 · prefill", ours: 17.54, theirs: 2.32, unit: "t/s", delta: "7.6×" },
  { model: "Ternary Bonsai 27B", note: "PQ2_0 · generation", ours: 8.45, theirs: 3.82, unit: "t/s", delta: "2.2×" },
  { model: "Qwen3.5-4B", note: "Q4_K_M · prefill 512", ours: 84.24, theirs: 56.18, unit: "t/s", delta: "+50%" },
  { model: "Qwen3.5-4B", note: "four users at once, total", ours: 37.0, theirs: 19.0, unit: "t/s", delta: "1.9×" },
];

export const PROOF: { to: number; decimals: number; prefix?: string; suffix: string; label: string }[] = [
  { to: 4.8, decimals: 1, suffix: "×", label: "faster prefill on a 35B model larger than RAM" },
  { to: 8.6, decimals: 1, suffix: "×", label: "faster model load than llama.cpp" },
  { to: 31.4, decimals: 1, suffix: " t/s", label: "Qwen3.5-4B writing code with DFlash drafting, up from 14.1" },
  { to: 40, decimals: 0, suffix: "B", label: "parameters: the size of model raminfer is built to run at home" },
];

export const RAMINFER_FEATURES: { icon: IconName; title: string; body: string }[] = [
  { icon: "pick", title: "Models larger than your RAM", body: "A two-level expert cache streams mixture-of-experts layers from the SSD, so a 35 GB model answers on a 16 GB laptop." },
  { icon: "bolt", title: "Lossless drafting", body: "DFlash, MTP heads and suffix decoding guess ahead, and the big model checks every guess. The output stays identical, with sampling too." },
  { icon: "chip", title: "Kernels for your exact processor", body: "Machine code generated at start-up for AVX2, AVX-VNNI or AVX-512, with performance and efficiency cores scheduled together." },
  { icon: "plug", title: "The APIs your apps already speak", body: "OpenAI chat and Responses, Anthropic messages and Ollama on 127.0.0.1, with tools, JSON schemas, pictures and embeddings." },
  { icon: "window", title: "Chat in the terminal or browser", body: "raminfer chat, or raminfer web with a full chat page and a Models window that shows what fits your memory." },
  { icon: "people", title: "Several users at once", body: "Up to four requests share one read of the weights: 37 tokens a second in total on Qwen3.5-4B, against 19 for llama-server." },
  { icon: "film", title: "Pictures and speech", body: "Qwen3.5 answers questions about images. Qwen3-ASR transcribes 30 languages at about 8× real time, on the CPU." },
  { icon: "scroll", title: "Long chats, little memory", body: "A prompt cache that survives restarts, 8-bit or 4-bit conversation memory, and old turns dropped in large steps." },
];

export const RAMINFER_COMMANDS: [string, string][] = [
  ["raminfer chat", "Chat in the terminal. --think low lets the model reason first, /image shows it a picture."],
  ["raminfer web", "Chat in your browser, with a chat list, pictures, thinking control and the Models window."],
  ["raminfer serve", "OpenAI, Anthropic and Ollama APIs on http://127.0.0.1:8080 for your other apps."],
  ["raminfer pull [name]", "List tested models and which fit your computer, or fetch any GGUF from Hugging Face."],
  ["raminfer transcribe file", "Speech to text with Qwen3-ASR, 30 languages, detected automatically."],
  ["raminfer bench", "Measure prefill and generation on your own machine."],
];

export const HARNESS_FEATURES: { icon: IconName; title: string; body: string }[] = [
  { icon: "route", title: "Any model, with routing", body: "Fallback chains for outages and rate limits, escalation to a stronger model when a turn struggles, a cheap model for summaries." },
  { icon: "lock", title: "Safe by default", body: "An operating-system sandbox for every command: MXC on Windows 11, bubblewrap on Linux, Seatbelt on macOS. Windows 10 has none yet. Commands have no network until you allow it." },
  { icon: "scroll", title: "Nothing is lost", body: "A durable event log you can replay. Crash recovery never re-runs a tool. Checkpoints, and rewind to any of them." },
  { icon: "heart", title: "Claude Code compatible", body: "Its skills, hooks (34 events), plugins, slash commands, output styles, custom agents, MCP servers and .lsp.json work unchanged." },
  { icon: "people", title: "The full agent tool kit", body: "Subagents and agent teams, plan mode, git worktrees, background commands, scheduled prompts, web search, computer use." },
  { icon: "chip", title: "Context that lasts", body: "A cache-stable prompt, plus four ways to free context: the agent's own notes, automatic clearing, long outputs kept in files, and compaction." },
  { icon: "term", title: "Steer while it works", body: "Type during a turn and the agent reads it at its next step. Esc interrupts. Shift+Tab plans first." },
  { icon: "window", title: "A browser of its own", body: "It opens live sites, compares prices, fills in forms and prepares an order. Your yes places it, and passwords stay with you." },
  { icon: "plug", title: "Embeddable", body: "A JSON-RPC server over stdio, pipes, TCP, HTTP+SSE or WebSocket, with Python and TypeScript SDKs." },
];

/** The same model and tasks for all three; from docs/benchmarks.md in the ramharness repo, 26 December 2026. */
export const MEASURED: { row: string; cells: string[] }[] = [
  { row: "Harder bugs solved, of 26", cells: ["15", "12", "11"] },
  { row: "Tokens for the harder bugs", cells: ["41.6 M", "78.8 M", "73.0 M"] },
  { row: "Real bugs solved, of 60 runs", cells: ["54", "55", "54"] },
  { row: "Tokens for those bugs", cells: ["23.7 M", "39.0 M", "76.2 M"] },
  { row: "Time for those bugs", cells: ["2 h 37 min", "2 h 56 min", "3 h 45 min"] },
  { row: "Written texts, score of 10 by a blind judge", cells: ["8.4", "7.0", "6.6"] },
  { row: "Everyday tasks done right, of 56", cells: ["46", "47", "42"] },
  { row: "Tokens for those tasks", cells: ["1.8 M", "4.1 M", "6.9 M"] },
];

export const PROVIDERS: { id: string; key: string; model: string; local?: boolean }[] = [
  { id: "raminfer", key: "none", model: "the loaded model", local: true },
  { id: "ollama", key: "none", model: "qwen3.5:4b", local: true },
  { id: "nim", key: "NVIDIA_API_KEY", model: "nemotron-3.5-super-vl-120b-a12b" },
  { id: "gemini", key: "GEMINI_API_KEY", model: "gemini-3.5-flash-lite" },
  { id: "chatgpt", key: "sign in, Plus or Pro", model: "the plan's models" },
  { id: "openai", key: "OPENAI_API_KEY", model: "gpt-5.5" },
  { id: "openrouter", key: "OPENROUTER_API_KEY", model: "openrouter/auto" },
  { id: "compatible", key: "RAMHARNESS_COMPATIBLE_API_KEY", model: "any OpenAI-compatible API" },
];

export const HARNESS_COMMANDS: [string, string][] = [
  ["ramharness chat", "The terminal UI. Enter sends and steers, Esc interrupts, Shift+Tab plans."],
  ['ramharness run "…"', "One turn for scripts and CI; --json prints NDJSON events."],
  ["ramharness serve", "The JSON-RPC server that editors, apps and the SDKs talk to."],
  ["ramharness rewind", "Put the workspace back to a checkpoint."],
  ["ramharness sessions", "List sessions; log ID --full replays exactly what the model saw."],
  ["ramharness mcp", "Add MCP servers, or well-known connectors by name."],
  ["ramharness doctor", "Check the sandbox, shells and keys."],
];

export const COMPARE_COLS = ["ramharness", "Claude Code", "Codex CLI", "Gemini CLI", "OpenCode"];
export const COMPARE: { row: string; cells: string[] }[] = [
  { row: "Models from many providers, local and cloud", cells: ["yes", "Claude", "OpenAI first", "Gemini", "yes"] },
  { row: "Fallback, escalation and a summarizer model", cells: ["yes", "fallback model", "—", "—", "—"] },
  { row: "Claude Code's skills, hooks and plugins", cells: ["yes", "yes", "—", "own format", "own format"] },
  { row: "Agent teams", cells: ["yes", "yes", "—", "—", "—"] },
  { row: "Self-tuning per model (evolve)", cells: ["yes", "—", "—", "—", "—"] },
  { row: "IDE extension", cells: ["VS Code", "yes", "yes", "yes", "yes"] },
];

export const LAYERS: { name: string; body: string }[] = [
  { name: "chat · run · serve · SDKs", body: "How you talk to it: the terminal, scripts, the desktop app, VS Code, your own code." },
  { name: "ram-server", body: "Providers and routing: raminfer, NIM, Gemini, OpenAI and more behind one interface." },
  { name: "ram-core", body: "The session actor and the durable event log: replay and crash recovery." },
  { name: "ram-agent", body: "The agent loop: context management, hooks, skills, subagents, MCP and language servers." },
  { name: "ram-tools · ram-policy · ram-sandbox", body: "Tools, permissions, and the operating-system sandbox every command runs in." },
];

export const FAQ: [string, string][] = [
  ["Is it free?", "Yes. raminfer and ramharness are free to download and run, and both are open source. raminfer needs no account; ramharness needs a local model, a ChatGPT Plus or Pro plan, or your own API key for a cloud one."],
  ["Will raminfer run on my computer?", "Windows 10 or 11, or Linux, on a 64-bit Intel or AMD processor with AVX2. No graphics card is needed; Vulkan and NVIDIA GPUs are used when present. Macs are not supported yet."],
  ["Does anything I type go online?", "With raminfer, no: the model runs on your processor. With ramharness, your messages and what the agent reads for them go to the model provider you pick, and the words of a web search go to a search service. Commands have no network until you allow it."],
  ["Which systems does ramharness support?", "Windows 10 and 11 (x64), macOS 13 or newer (Apple silicon and Intel), and Linux (x64 and arm64). Each has an installer with the desktop app and the ramharness command: an exe, a pkg, and a deb or rpm. An AppImage has the app alone."],
  ["Windows warned me about the installer.", "The ramharness installer is not code-signed yet, so SmartScreen may ask. Choose More info, then Run anyway. It installs for your user only, without admin rights. Smart App Control, where it is on, blocks unsigned apps and has no Run anyway."],
  ["My Mac says it cannot check the installer.", "Apple has not checked ramharness yet. Open the installer once, then go to System Settings, Privacy & Security, and choose Open Anyway. Installing with install.sh --app avoids the question."],
  ["Can I use my ChatGPT plan in ramharness?", "Yes, with ChatGPT Plus or Pro. Choose Continue with ChatGPT in Settings, Providers, or run ramharness chatgpt login. Chats then use the plan's included usage, which you can limit in ChatGPT's settings. It is a preview at OpenAI and may change. For Claude and Gemini models, add an API key."],
  ["How do I report a bug?", "Open an issue on the project's GitHub with the command you ran. For raminfer add what raminfer probe prints; for ramharness, what ramharness doctor prints."],
];

export type Release = { date: string; product: "raminfer" | "ramharness"; version: string; tag: string; body: string };
/** what shipped, newest first; dates are those of the GitHub releases */
export const SHIPPED: Release[] = [
  { date: "2026-12-27", product: "ramharness", version: "v0.10.0", tag: "v0.10.0", body: "A calmer desktop app: every model listed once, whichever providers offer it, and a line that says what the agent is doing in its own words. You can scroll up while it writes, and words you did not send are kept." },
  { date: "2026-12-26", product: "ramharness", version: "v0.9.0", tag: "v0.9.0", body: "Jobs run until the work is done, not until 200 steps. Undo works without git, a file lost to a command can be put back, and it finds out by itself whether a model sees pictures." },
  { date: "2026-12-26", product: "ramharness", version: "v0.8.0", tag: "v0.8.0", body: "Long jobs use fewer tokens: files it rewrote and old thinking are cleared along with old output. A site you name opens without a question; orders and payments still ask." },
  { date: "2026-12-26", product: "ramharness", version: "v0.7.0", tag: "v0.7.0", body: "A browser of its own: it shops, compares prices and fills in forms, and orders only after your yes. /goal works on until its checks pass. Less asking in chats without a folder." },
  { date: "2026-12-25", product: "ramharness", version: "v0.6.3", tag: "v0.6.3", body: "A full answer is no longer replaced by a shorter one, a wrong key is found before it is saved, and an error comes with a button to try again or continue." },
  { date: "2026-12-25", product: "ramharness", version: "v0.6.2", tag: "v0.6.2", body: "A server the agent starts stays up, and the app shows it with a Stop button. Long chats keep track of the files they changed." },
  { date: "2026-12-25", product: "ramharness", version: "v0.6.1", tag: "v0.6.1", body: "Programs from winget and Python from uv work in the sandbox, a very long task ends with an answer, and the app asks before a command goes online." },
  { date: "2026-12-25", product: "ramharness", version: "v0.6.0", tag: "v0.6.0", body: "Reports whose figures and claims are checked before you read them, more bugs solved, and web pages the agent looks at itself." },
  { date: "2026-12-25", product: "ramharness", version: "v0.5.0", tag: "v0.5.0", body: "Word files can be changed and keep their look, long web pages can be searched, and everyday work takes fewer steps." },
  { date: "2026-12-24", product: "ramharness", version: "v0.4.15", tag: "v0.4.15", body: "The agent finishes a reply that was cut off, lets slow commands go on in the background, and searches the web without asking." },
  { date: "2026-12-24", product: "ramharness", version: "v0.4.13 and v0.4.14", tag: "v0.4.14", body: "Web search finds pages reliably again without a key, and PDFs and pages that need JavaScript can be read." },
  { date: "2026-12-23", product: "ramharness", version: "v0.4.10 to v0.4.12", tag: "v0.4.12", body: "Provider keys are saved once for the app, the terminal and VS Code, and the agent remembers its own thinking during a task." },
  { date: "2026-12-23", product: "ramharness", version: "v0.4.9", tag: "v0.4.9", body: "The agent notices when it goes round in circles, skills can be used from the app, and the VS Code panel is rebuilt." },
  { date: "2026-12-23", product: "ramharness", version: "v0.4.8", tag: "v0.4.8", body: "The agent keeps what it has read for longer, and sees a bug happen before it changes code." },
  { date: "2026-12-23", product: "ramharness", version: "v0.4.7", tag: "v0.4.7", body: "A dropped connection no longer ends a turn, and you can see and write to the agent's teammates." },
  { date: "2026-12-23", product: "ramharness", version: "v0.4.6", tag: "v0.4.6", body: "Approvals show the change itself, and the agent is asked to run the tests when it changed code and did not." },
  { date: "2026-12-23", product: "ramharness", version: "v0.4.5", tag: "v0.4.5", body: "The agent looks again when a test still fails, and the Library shows pictures of what you made." },
  { date: "2026-12-23", product: "ramharness", version: "v0.4.4", tag: "v0.4.4", body: "Faster edits and search, longer chats that cost less, and several API keys for one provider." },
  { date: "2026-12-22", product: "ramharness", version: "v0.4.3", tag: "v0.4.3", body: "A clearer model picker, a page for plugins, and finished work that folds into one line." },
  { date: "2026-12-22", product: "ramharness", version: "v0.4.2", tag: "v0.4.2", body: "Use the ChatGPT Plus or Pro plan you already pay for, with no API key." },
  { date: "2026-12-22", product: "ramharness", version: "v0.4.1", tag: "v0.4.1", body: "The desktop app on a Mac and on Linux, formatted replies in VS Code, and a new app icon." },
  { date: "2026-12-22", product: "ramharness", version: "v0.4.0", tag: "v0.4.0", body: "Your own model providers, a simpler model picker, every thinking effort level, and plugins from a repository or folder." },
  { date: "2026-12-21", product: "ramharness", version: "v0.3.3", tag: "v0.3.3", body: "Updates itself: the desktop app, the command line and the VS Code extension each check for a new version." },
  { date: "2026-12-21", product: "ramharness", version: "v0.3.2", tag: "v0.3.2", body: "The command line on Linux and macOS, a browser the agent can use, and undo in VS Code." },
  { date: "2026-12-21", product: "ramharness", version: "v0.3.1", tag: "v0.3.1", body: "One calm look across the desktop app, the terminal and VS Code, the same as this site." },
  { date: "2026-12-19", product: "ramharness", version: "v0.3.0", tag: "v0.3.0", body: "The agent harness: desktop app, CLI, VS Code extension and a one-click installer." },
  { date: "2026-12-15", product: "raminfer", version: "v0.1.1", tag: "v0.1.1", body: "The engine, in open beta for Windows and Linux." },
  { date: "2026-12-02", product: "raminfer", version: "v0.1.0", tag: "v0.1.0", body: "The first public version of the engine." },
];
export const releaseUrl = (r: Release) => `https://github.com/suyashkrishangarg/${r.product}/releases/tag/${r.tag}`;
export const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const WORKS_WITH = ["NVIDIA", "Gemini", "OpenAI", "OpenRouter", "Ollama", "Hugging Face models", "MCP servers", "VS Code"];

/** the ramya mark at 20 x 22 pixels, drawn from the brush logo (public/brand) */
export const MARK = [
  ".......###..........",
  "......######........",
  "......#######.......",
  ".....#######........",
  "...#########........",
  "..##########...####.",
  "..##################",
  "..#################.",
  ".....#############..",
  "....############....",
  "...###########......",
  "...#########........",
  "..########..........",
  ".########...........",
  ".########...........",
  "#########...........",
  "########............",
  ".#######............",
  ".#######............",
  "..#####.............",
  "...####.............",
  "....###.............",
];
