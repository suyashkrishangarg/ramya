import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SiteFooter, SiteNav } from "@/components/site/shell";
import { RELEASES } from "@/components/site/chrome";
import { getCurrentMember } from "@/lib/member";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your place on the waitlist",
  robots: { index: false, follow: false },
};

export default async function ProfilePage() {
  const member = await getCurrentMember();
  if (!member) redirect("/");

  // greet by first name, never by an id
  const first = (member.name ?? "").trim().split(/\s+/)[0];

  return (
    <>
      <SiteNav member />
      <main id="top">
        <section className="hero hero--statement" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div>
                <p className="hero__kicker">
                  <span className="dot" aria-hidden="true" />
                  {first ? `Welcome back, ${first}` : "Welcome back"}
                </p>
                <h1 id="hero-h">Your place on the ramharness waitlist</h1>
                <p className="hero__lead">
                  Your place is kept, and we will email you the day the beta opens. Ramya Flow early access comes with it.
                  Until then, raminfer runs on your computer today.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={RELEASES}>Download raminfer</a>
                  <a className="btn btn--secondary" href="/auth/signout">Sign out</a>
                </div>
              </div>
              <dl className="hero__facts">
                <div><dt>Place in line</dt><dd className="t-mono">#{String(member.position).padStart(5, "0")}</dd></div>
                <div><dt>Email</dt><dd className="truncate">{member.email}</dd></div>
                <div><dt>Name</dt><dd className="truncate">{member.name || "Not given"}</dd></div>
                <div><dt>Signed up with</dt><dd>{member.source === "google" ? "Google" : "Email"}</dd></div>
              </dl>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter h2="Try raminfer while you wait" line="The engine ramharness runs on is free for Windows and Linux today." />
    </>
  );
}
