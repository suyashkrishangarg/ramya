import { Ornament } from "./sprites";

/* small building blocks for the pixel site: section heads, terminals, XP bars. */

export type TermLine =
  | { k: "cmd"; t: string; cwd?: string; wait?: number }
  | { k: "out" | "ok" | "dim" | "warn" | "add" | "del" | "tool" | "gap"; t?: string; wait?: number; html?: string };

export function Terminal({
  title,
  meta,
  lines,
  label,
  className = "",
}: {
  title: string;
  meta?: string;
  lines: TermLine[];
  label: string;
  className?: string;
}) {
  return (
    <div className={`px-term ${className}`} data-term role="img" aria-label={label}>
      <div className="px-term__bar">
        <span className="px-term__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="px-term__title">{title}</span>
        {meta && <span className="px-term__meta">{meta}</span>}
      </div>
      <div className="px-term__screen" aria-hidden="true">
        {lines.map((l, i) =>
          l.k === "cmd" ? (
            <div key={i} className="px-term__ln px-term__cmd" data-ln={l.wait ?? 0}>
              <span className="px-term__cwd">{l.cwd ?? "~"}</span>
              <span className="px-term__sig">&gt;</span>
              <span data-typed>{l.t}</span>
            </div>
          ) : l.k === "gap" ? (
            <div key={i} className="px-term__ln px-term__gap" data-ln={l.wait ?? 0} />
          ) : (
            <div
              key={i}
              className={`px-term__ln px-term__${l.k}`}
              data-ln={l.wait ?? 0}
              {...(l.html ? { dangerouslySetInnerHTML: { __html: l.html } } : { children: l.t })}
            />
          ),
        )}
        <div className="px-term__ln px-term__cmd px-term__idle" data-ln="200">
          <span className="px-term__cwd">~</span>
          <span className="px-term__sig">&gt;</span>
          <i className="px-term__caret" />
        </div>
      </div>
    </div>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-kicker" data-reveal>
      {children}
    </p>
  );
}

export function SectionHead({
  kicker,
  title,
  lead,
  center = false,
  ornament = false,
  id,
}: {
  kicker: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  center?: boolean;
  ornament?: boolean;
  id?: string;
}) {
  return (
    <div className={`px-head${center ? " px-head--center" : ""}`}>
      {ornament && <Ornament />}
      <Kicker>{kicker}</Kicker>
      <h2 className="px-h2" id={id} data-reveal>
        {title}
      </h2>
      {lead && (
        <p className="px-lead" data-reveal>
          {lead}
        </p>
      )}
    </div>
  );
}

/** an XP bar: fills to `pct` when scrolled into view */
export function XpBar({ pct, tone = "grass" }: { pct: number; tone?: "grass" | "water" | "stone" }) {
  return (
    <span className={`px-bar px-bar--${tone}`} data-bar style={{ "--w": `${pct}%` } as React.CSSProperties} aria-hidden="true">
      <i />
    </span>
  );
}
