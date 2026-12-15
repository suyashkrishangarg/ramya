import { redirect } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { navHtml, footerHtml, RELEASES } from "@/components/site/chrome";
import { HOME_MAIN, FAQ_DATA } from "@/components/site/home";

export const dynamic = "force-dynamic";

type HomeProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;

  // safety net — if supabase's url configuration falls back to the wrong host
  // (site url still defaulting to localhost), send the oauth code to the real
  // callback handler instead of showing a dead `/?code=…` page.
  const oauthCode = params.code;
  if (typeof oauthCode === "string" && oauthCode.length > 0) {
    const qs = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (key === "google" || key === "welcome") continue;
      if (Array.isArray(value)) value.forEach((v) => qs.append(key, v));
      else if (value !== undefined) qs.set(key, value);
    }
    redirect(`/auth/callback?${qs.toString()}`);
  }

  // google sign-up notices live on the signup page
  if (params.google === "unconfigured" || params.google === "error") {
    redirect(`/signup?google=${params.google}`);
  }

  return (
    <>
      <header className="nav" dangerouslySetInnerHTML={{ __html: navHtml("") }} />
      <main id="top" dangerouslySetInnerHTML={{ __html: HOME_MAIN }} />
      <footer
        className="footer closing footer--dark ground-inverse"
        id="contact"
        aria-labelledby="close-h"
        dangerouslySetInnerHTML={{
          __html: footerHtml("", {
            h2: "Try raminfer on your laptop",
            line: "Free for Windows and Linux. No account and no installer.",
          }),
        }}
      />
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href={RELEASES}>
          Download the beta
        </a>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_DATA.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
    </>
  );
}
