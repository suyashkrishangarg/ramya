/* Real pictures of the ramharness desktop app, and the tour that walks through them. Every picture
   is the real app after a real session on NVIDIA NIM: no invented UI. */
import type { ReactNode } from "react";
import { PixelIcon, type IconName } from "./pixel-icon";

const SHOTS = {
  work: {
    src: "/shots/app-work.webp",
    alt: "The ramharness desktop app after a real session: a request to fix a header parser, the steps it took, the answer with the tests passing, and the change to headers.py beside it",
  },
  ask: {
    src: "/shots/app-ask.webp",
    alt: "The same session a moment earlier: the agent waits, asking whether it may run python test_headers.py, with Allow once, Allow commands in this chat and Deny",
  },
  models: {
    src: "/shots/app-models.webp",
    alt: "A new chat with the model menu open: the model, More models, Model settings, and the effort levels from Auto and Off to Max",
  },
  plugins: {
    src: "/shots/app-plugins.webp",
    alt: "The Plugins page: tabs for plugins, connectors, skills, commands, subagents and hooks, a search box, and a catalogue of plugins to add",
  },
  artifact: {
    src: "/shots/app-artifact.webp",
    alt: "A chat that made a pomodoro timer, with the working page open beside it",
  },
} as const;

export function AppShot({ shot, eager }: { shot: keyof typeof SHOTS; eager?: boolean }) {
  const s = SHOTS[shot];
  return (
    <figure className="px-shot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={s.src} alt={s.alt} width={1800} height={1125} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" />
    </figure>
  );
}

const STOPS: { shot: keyof typeof SHOTS; icon: IconName; title: string; body: string; points: ReactNode[] }[] = [
  {
    shot: "ask",
    icon: "lock",
    title: "It asks before it acts.",
    body: "Reads and edits stay inside your project. Before a command runs, you see it and decide.",
    points: ["Allow once, for the whole chat, or not at all", "Commands run in a sandbox, with the network off by default", "Undo a turn and the files go back"],
  },
  {
    shot: "models",
    icon: "route",
    title: "The right model, thinking as hard as you want.",
    body: "Pick a model and set its effort, from off to max, without leaving the chat. Each model keeps its own settings.",
    points: ["NVIDIA, Gemini, OpenAI, OpenRouter, raminfer and Ollama", "Your ChatGPT Plus or Pro plan, with no key", "Add your own OpenAI-compatible server", "Keys stay in your system's own key store"],
  },
  {
    shot: "plugins",
    icon: "plug",
    title: "Add what it is missing.",
    body: "Search a catalogue of plugins in Claude Code's format, or add your own from a repository or a folder.",
    points: ["See what is inside before you add it", "Connectors, skills, commands, subagents and hooks on one page", "They work in the terminal too"],
  },
  {
    shot: "artifact",
    icon: "window",
    title: "It makes things you can use.",
    body: "Ask for a page, a diagram or a document and it opens beside the chat, ready to try.",
    points: ["No project folder needed", "Every file it makes is kept in the Library"],
  },
];

export function Tour() {
  return (
    <div className="px-tour">
      {STOPS.map((s) => (
        <div className="px-tour__row" key={s.shot}>
          <div className="px-tour__txt" data-fx="rise">
            <PixelIcon name={s.icon} size={44} />
            <h3 className="px-h3">{s.title}</h3>
            <p>{s.body}</p>
            <ul className="px-ticks">
              {s.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
          <div data-fx="dissolve" data-noleaf>
            <AppShot shot={s.shot} />
          </div>
        </div>
      ))}
    </div>
  );
}
