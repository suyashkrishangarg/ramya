import type { Metadata } from "next";
import { KitHead, KIT_HTML } from "@/components/site/kit-head";
import { KitScripts } from "@/components/site/kit-scripts";
import { navHtml } from "@/components/site/chrome";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found · ramya ai",
  description: "The page you followed does not exist on ramyaai.tech.",
};

/** the 404 for every route (two root layouts, so it renders its own <html>) */
export default function GlobalNotFound() {
  return (
    <html {...KIT_HTML} suppressHydrationWarning>
      <head>
        <KitHead layered />
      </head>
      <body suppressHydrationWarning>
        <header className="nav" dangerouslySetInnerHTML={{ __html: navHtml("/") }} />
        <main id="top">
          <section className="hero hero--statement" data-enter aria-labelledby="hero-h">
            <div className="wrap">
              <div className="hero-text hero__in">
                <div>
                  <p className="hero__kicker">Error 404</p>
                  <h1 id="hero-h">This page does not exist</h1>
                  <p className="hero__lead">
                    The link may be old. The products page, for one, is now a section of the home page.
                  </p>
                  <div className="btn-row">
                    <a className="btn btn--primary" href="/">Go to the home page</a>
                    <a className="btn btn--secondary" href="/#products">See the products</a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <KitScripts />
      </body>
    </html>
  );
}
