/* the site's nav and footer as React elements, for the app pages (signup, profile, chat). */
import { footerHtml, navHtml } from "./chrome";

export function SiteNav({ member = false }: { member?: boolean }) {
  return <header className="nav" dangerouslySetInnerHTML={{ __html: navHtml("/", undefined, { member }) }} />;
}

export function SiteFooter({ h2, line }: { h2: string; line: string }) {
  return (
    <footer
      className="footer closing footer--dark ground-inverse"
      id="contact"
      aria-labelledby="close-h"
      dangerouslySetInnerHTML={{ __html: footerHtml("/", { h2, line }) }}
    />
  );
}
