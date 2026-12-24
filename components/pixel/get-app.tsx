"use client";
/* the main download button: says the system the visitor is on. Windows gets the installer itself; a
   Mac cannot tell a page which chip it has and Linux has several packages, so those open the
   download page at their row. */
import { useSyncExternalStore } from "react";
import { HARNESS_SETUP } from "@/components/site/chrome";

const GET = {
  win: ["Download for Windows", HARNESS_SETUP],
  mac: ["Download for Mac", "/download#mac"],
  linux: ["Download for Linux", "/download#linux"],
  other: ["Download ramharness", "/download"],
} as const;

function system(): keyof typeof GET {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad/.test(ua)) return "other";
  return /Windows/.test(ua) ? "win" : /Mac/.test(ua) ? "mac" : /Linux/.test(ua) ? "linux" : "other";
}

const never = () => () => {};

export function GetApp() {
  const [label, href] = GET[useSyncExternalStore(never, system, () => "other" as const)];
  return (
    <a className="px-btn px-btn--lg" href={href}>
      {label}
    </a>
  );
}
