import type { Metadata } from "next";
import {
  GITHUB,
  GUIDE,
  HARNESS_GITHUB,
  HARNESS_MAC_ARM,
  HARNESS_MAC_INTEL,
  HARNESS_NOTES,
  HARNESS_RELEASES,
  HARNESS_SETUP,
  HARNESS_SIGNING,
  HARNESS_VERSION,
  RAMINFER_VERSION,
  RELEASES,
  harnessLinux,
} from "@/components/site/chrome";
import { PageTop, PixelNav, PixelFooter } from "@/components/pixel/chrome";
import { SectionHead } from "@/components/pixel/ui";

export const metadata: Metadata = {
  title: "Download",
  description: "Download ramharness for Windows, macOS and Linux, and raminfer for Windows and Linux. Free and open source.",
  alternates: { canonical: "/download" },
};

const RAMINFER = `${GITHUB}/releases/latest/download/raminfer`;

function Code({ id, children }: { id: string; children: string }) {
  return (
    <div className="px-code">
      <pre id={id}>{children}</pre>
      <button className="px-copy" type="button" data-copy={id}>
        Copy
      </button>
    </div>
  );
}

function Get({ id, title, body, links }: { id?: string; title: string; body: React.ReactNode; links: [string, string, boolean?][] }) {
  return (
    <div className="px-get__row" id={id}>
      <h3 className="px-h3">{title}</h3>
      <p>{body}</p>
      <div className="px-get__btns">
        {links.map(([label, href, main]) => (
          <a key={href} className={`px-btn${main ? "" : " px-btn--light"}`} href={href}>
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function DownloadPage() {
  return (
    <>
      <PixelNav current="download" />
      <main id="main">
        <PageTop title="Download" lead="Both products are free and open source. ramharness brings the desktop app and the command line together." />
        <section className="px-section" id="ramharness" aria-labelledby="h-h">
          <div className="px-wrap">
            <SectionHead id="h-h" title="ramharness" lead={<>Version {HARNESS_VERSION.slice(1)}. <a className="px-link" href={HARNESS_NOTES}>What is new</a></>} />
            <div className="px-get">
              <Get
                id="windows"
                title="Windows"
                body="Windows 10 and 11, x64. Installs for your user only, without admin rights."
                links={[["Download for Windows", HARNESS_SETUP, true]]}
              />
              <Get id="mac" title="Mac" body="macOS 13 or newer. Most Macs since late 2020 have Apple silicon." links={[["Apple silicon", HARNESS_MAC_ARM], ["Intel", HARNESS_MAC_INTEL]]} />
              <Get
                id="linux"
                title="Linux"
                body={
                  <>
                    For x64. On arm64: <a className="px-link" href={harnessLinux("arm64", "deb")}>deb</a>, <a className="px-link" href={harnessLinux("arm64", "rpm")}>rpm</a> or <a className="px-link" href={harnessLinux("arm64", "AppImage")}>AppImage</a>. The AppImage has the app without the command line.
                  </>
                }
                links={[["deb", harnessLinux("x64", "deb")], ["rpm", harnessLinux("x64", "rpm")], ["AppImage", harnessLinux("x64", "AppImage")]]}
              />
              <Get title="VS Code" body={<>Download the .vsix, then run <code>code --install-extension</code> with its name.</>} links={[["Get the extension", HARNESS_RELEASES]]} />
            </div>
          </div>
        </section>

        <section className="px-section px-tint" aria-labelledby="first-h">
          <div className="px-wrap px-split px-split--top">
            <SectionHead id="first-h" title="The first time" accent="you open it." lead="Our installers are new to Windows and macOS, so they ask you to confirm." />
            <div className="px-prose">
              <p>
                <b>Windows:</b> if SmartScreen asks, choose More info, then Run anyway. Where Smart App Control is on, Windows blocks apps that are not code-signed. We have applied to the SignPath Foundation for signing: <a href={HARNESS_SIGNING}>our code signing policy</a>.
              </p>
              <p>
                <b>Mac:</b> open the installer once, then go to System Settings, Privacy &amp; Security, and choose Open Anyway.
              </p>
              <p>
                <b>Linux:</b> the deb and rpm packages bring Bubblewrap, which the sandbox needs.
              </p>
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="term-h">
          <div className="px-wrap px-split px-split--top">
            <SectionHead
              id="term-h"
              title="From a terminal"
              lead={<>These use GitHub&apos;s <code>gh</code> and check each file&apos;s SHA-256. For the app as well as the command, add <code>-App</code> on Windows or <code>--app</code> elsewhere. You can also <a className="px-link" href={HARNESS_GITHUB}>build from source</a>.</>}
            />
            <div className="px-prose" style={{ minWidth: 0 }}>
              <p>Windows</p>
              <Code id="cli-win">{`gh release download --repo suyashkrishangarg/ramharness --pattern install.ps1 --dir $env:TEMP --clobber
powershell -NoProfile -ExecutionPolicy Bypass -File "$env:TEMP\\install.ps1"`}</Code>
              <p>Mac and Linux</p>
              <Code id="cli-unix">{`gh release download --repo suyashkrishangarg/ramharness --pattern install.sh && bash install.sh`}</Code>
            </div>
          </div>
        </section>

        <section className="px-section px-tint" id="raminfer" aria-labelledby="r-h">
          <div className="px-wrap">
            <SectionHead id="r-h" title="raminfer" lead={<>Version {RAMINFER_VERSION.slice(1)}, in open beta. <a className="px-link" href={GUIDE}>Step-by-step guide</a></>} />
            <div className="px-get">
              <Get title="Windows" body="Windows 10 and 11, on a 64-bit processor with AVX2. Extract the zip and open raminfer.exe." links={[["Download zip", `${RAMINFER}-windows-x64.zip`]]} />
              <Get title="Linux" body="On a 64-bit processor with AVX2. A graphics card is optional." links={[["Download tar.gz", `${RAMINFER}-linux-x64.tar.gz`]]} />
              <Get title="Mac" body="Not supported yet." links={[["All releases", RELEASES]]} />
            </div>
          </div>
        </section>
      </main>
      <PixelFooter title="Need a hand?" line="Write to us and we will help you get started." />
    </>
  );
}
