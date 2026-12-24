import type { Metadata } from "next";
import { PageTop, PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { SHIPPED, day, releaseUrl } from "@/components/pixel/content";

export const metadata: Metadata = {
  title: "Changelog",
  description: "What is new in ramharness and raminfer, release by release.",
  alternates: { canonical: "/changelog" },
};

export default function ChangelogPage() {
  return (
    <>
      <PixelNav current="changelog" />
      <main id="main">
        <PageTop title="Changelog" lead="What is new in ramharness and raminfer. The desktop app, the terminal and VS Code offer each new version themselves." />
        <section className="px-section" aria-label="Releases">
          <div className="px-wrap">
            <ol className="px-log">
              {SHIPPED.map((r) => (
                <li key={`${r.product}-${r.version}`}>
                  <time dateTime={r.date}>{day(r.date)}</time>
                  <div>
                    <h2 className="px-h3">
                      {r.product} {r.version}
                    </h2>
                    <p>{r.body}</p>
                    <a className="px-link" href={releaseUrl(r)} aria-label={`Release notes for ${r.product} ${r.tag}`}>
                      Release notes →
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <PixelFooter title="Get the newest version." line="Free, for Windows, macOS and Linux." />
    </>
  );
}
