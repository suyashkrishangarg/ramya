/* small building blocks shared by the public pages (styles in app/(site)/pixel.css). */
import { Fragment, type ReactNode } from "react";
import { BENCH, MACHINE } from "./content";
import { PixelIcon, type IconName } from "./pixel-icon";

/** a heading whose words drop in one after another, like blocks landing */
export function Words({ text, from = 0 }: { text: string; from?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="px-w" style={{ ["--i" as string]: from + i }}>
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </>
  );
}

export function Kicker({ children, tone }: { children: ReactNode; tone?: "sea" | "moss" | "light" }) {
  return (
    <p className={`px-kicker${tone ? ` px-kicker--${tone}` : ""}`} data-fx="type">
      <span>{children}</span>
    </p>
  );
}

export function SectionHead({
  kicker,
  title,
  accent,
  lead,
  center,
  id,
  tone,
}: {
  kicker: string;
  title: string;
  /** a last line in the pixel face, with the moss-to-sea shimmer */
  accent?: string;
  lead?: ReactNode;
  center?: boolean;
  id?: string;
  tone?: "sea" | "moss" | "light";
}) {
  const n = title.split(" ").length;
  return (
    <div className={`px-head${center ? " px-head--center" : ""}`}>
      <Kicker tone={tone}>{kicker}</Kicker>
      <h2 className="px-h2" id={id} data-fx="drop">
        <Words text={title} />
        {accent ? (
          <>
            {" "}
            <span className="px-pix">
              <Words text={accent} from={n} />
            </span>
          </>
        ) : null}
      </h2>
      {lead ? (
        <p className="px-lead" data-fx="rise">
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** an empty box the leaves gather into while its section is in the middle of the screen */
export function Morph({ shape, tone = "mix", className = "" }: { shape: string; tone?: "moss" | "sea" | "mix" | "night"; className?: string }) {
  return <div className={`px-morph ${className}`} data-morph={shape} data-tone={tone} aria-hidden="true" />;
}

export type TermLine =
  | { kind: "cmd"; text: string; cwd?: string }
  | { kind: "out"; text: ReactNode; dim?: boolean }
  | { kind: "ok"; text: ReactNode }
  | { kind: "tool"; name: string; text: ReactNode };

export function Terminal({ title, meta, lines, label, className = "" }: { title: string; meta?: string; lines: TermLine[]; label: string; className?: string }) {
  return (
    <figure className={`px-term ${className}`} aria-label={label} data-term>
      <div className="px-term__bar" aria-hidden="true">
        <span className="px-dots"><i /><i /><i /></span>
        <span className="px-term__title">{title}</span>
        {meta ? <span className="px-term__meta">{meta}</span> : null}
      </div>
      <div className="px-term__screen">
        {lines.map((l, i) => {
          if (l.kind === "cmd")
            return (
              <div className="px-term__ln" data-ln key={i}>
                <span className="px-term__cwd">{l.cwd ?? "~"}</span>
                <span className="px-term__sig">❯</span>
                <span data-typed={l.text}>{l.text}</span>
              </div>
            );
          if (l.kind === "tool")
            return (
              <div className="px-term__ln px-term__tool" data-ln="380" key={i}>
                <b>{l.name}</b>
                {l.text}
              </div>
            );
          return (
            <div className={`px-term__ln ${l.kind === "ok" ? "px-term__ok" : l.dim ? "px-term__dim" : "px-term__out"}`} data-ln="300" key={i}>
              {l.text}
            </div>
          );
        })}
        <div className="px-term__ln px-term__end" aria-hidden="true">
          <span className="px-term__caret" />
        </div>
      </div>
    </figure>
  );
}

/** raminfer against llama.cpp on the same laptop, as health bars that fill in when seen */
export function BenchBars({ rows = BENCH }: { rows?: typeof BENCH }) {
  return (
    <div className="px-bench">
      <div className="px-bench__head">
        <span>tokens per second · higher is better</span>
        <span>{MACHINE}</span>
      </div>
      <div className="px-bench__rows" data-stagger>
        {rows.map((b, i) => {
          const max = Math.max(b.ours, b.theirs);
          return (
            <div className="px-bench__row" key={i} data-fx="rise">
              <div className="px-bench__name">
                <b>{b.model}</b>
                <span>{b.note}</span>
              </div>
              <div className="px-bench__bars">
                <div className="px-bench__line">
                  <span>raminfer</span>
                  <span className="px-bar" data-bar style={{ ["--w" as string]: `${(b.ours / max) * 100}%` }}>
                    <i />
                  </span>
                  <b>{b.ours}</b>
                </div>
                <div className="px-bench__line px-bench__line--them">
                  <span>llama.cpp</span>
                  <span className="px-bar px-bar--them" data-bar style={{ ["--w" as string]: `${(b.theirs / max) * 100}%` }}>
                    <i />
                  </span>
                  <b>{b.theirs}</b>
                </div>
              </div>
              <span className="px-bench__delta">{b.delta}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** a small living pixel world (the same afternoon as the heroes) with a big pixel icon floating in it */
export function SceneArt({ scene = "day", icon, className = "" }: { scene?: "day" | "golden"; icon: IconName; className?: string }) {
  return (
    <div className={`px-sceneart ${className}`} aria-hidden="true">
      <canvas className="px-scene" data-scene={scene} />
      <span className="px-sceneart__ico">
        <PixelIcon name={icon} size={120} />
      </span>
    </div>
  );
}
