/* Real pictures of the ramharness desktop app, and the tour that walks through them. Every picture
   is the real app after a real session on NVIDIA NIM: no invented UI. */
import type { ReactNode } from "react";
import { PixelIcon, type IconName } from "./pixel-icon";

const SHOTS = {
  work: {
    src: "/shots/app-work.webp",
    alt: "The ramharness desktop app after a real session: a request to fix a header parser, the steps it took, and the answer with the tests passing",
  },
  ask: {
    src: "/shots/app-ask.webp",
    alt: "The same session a moment earlier: the agent waits, asking whether it may run python test_headers.py, with Allow once, Allow commands in this chat and Deny",
  },
  models: {
    src: "/shots/app-models.webp",
    alt: "The All models window: providers on the left, a search box on top and a long list of models",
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
    title: "Every model in one window.",
    body: "Search across your providers, star the ones you like, and set how hard a model thinks, from off to max.",
    points: ["NVIDIA, Gemini, OpenAI, OpenRouter, raminfer and Ollama", "Your ChatGPT Plus or Pro plan, with no key", "Add your own OpenAI-compatible server", "Keys stay in your system's own key store"],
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
