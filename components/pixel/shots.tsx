"use client";
/* Real screenshots of ramharness, one surface at a time. Every picture is a render of the real
   app replaying a real session (NIM, Nemotron 3.5 Super): no invented UI. */
import { useState } from "react";

export type Shot = { key: string; label: string; src: string; alt: string; w: number; h: number; tall?: boolean };

export const HARNESS_SHOTS: Shot[] = [
  {
    key: "desktop",
    label: "Desktop",
    src: "/shots/desktop-light.webp",
    alt: "The ramharness desktop app after a real session: the request, a collapsed line of steps (read 2 files, edited 1, ran 2 commands, 1 failed), the answer, and the change to headers.py in the side panel",
    w: 1600,
    h: 1012,
  },
  {
    key: "dusk",
    label: "Desktop at dusk",
    src: "/shots/desktop-dark.webp",
    alt: "The same session in the desktop app's dark theme",
    w: 1600,
    h: 1012,
  },
  {
    key: "terminal",
    label: "Terminal",
    src: "/shots/terminal.webp",
    alt: "ramharness chat in a terminal: it reads two files, edits headers.py with a red and green diff, runs python test_headers.py (4 passed, 0 failed) and answers",
    w: 1400,
    h: 1111,
  },
  {
    key: "vscode",
    label: "VS Code",
    src: "/shots/vscode.webp",
    alt: "The ramharness sidebar in VS Code: the request, a tick or a cross for each tool call, the test output and the answer",
    w: 760,
    h: 1440,
    tall: true,
  },
];

export function ShotTabs({ shots = HARNESS_SHOTS, initial = 0 }: { shots?: Shot[]; initial?: number }) {
  const [on, setOn] = useState(initial);
  const s = shots[on];
  return (
    <div className="px-shots">
      <div className="px-shots__tabs" role="tablist" aria-label="ramharness, by surface">
        {shots.map((x, i) => (
          <button
            key={x.key}
            role="tab"
            id={`shot-tab-${x.key}`}
            aria-selected={i === on}
            aria-controls="shot-panel"
            className={i === on ? "is-on" : ""}
            onClick={() => setOn(i)}
            type="button"
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className={`px-shots__frame ${s.tall ? "is-tall" : ""}`} role="tabpanel" data-noleaf id="shot-panel" aria-labelledby={`shot-tab-${s.key}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={s.key} src={s.src} alt={s.alt} width={s.w} height={s.h} decoding="async" />
      </div>
      <p className="px-shots__note">Real screenshots of one real session: the agent fixed a small header parser and ran its tests.</p>
    </div>
  );
}
