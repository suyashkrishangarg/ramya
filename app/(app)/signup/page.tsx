import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { WaitlistCapsule } from "@/components/waitlist-capsule";
import { GoogleButton } from "@/components/google-button";
import { SiteFooter, SiteNav } from "@/components/site/shell";
import { getCurrentMember } from "@/lib/member";
import { supabaseConfigured } from "@/lib/supabase";

// how ramharness routes a task (the same diagram as the home page's products section)
const LANES = `<div class="dg" data-diagram='{"layout":"lanes","alt":"ramharness takes your task, runs routine steps on raminfer for free, sends hard steps to a cloud model and asks your approval before anything sensitive.","input":{"label":"Task","icon":"ui:message-square","sub":"Typed or timed"},"core":{"label":"ramharness","icon":"ui:route"},"lanes":[{"label":"Your PC","icon":"ui:cpu","done":true,"sub":"raminfer, free"},{"label":"Cloud","icon":"ui:cloud","done":true,"sub":"Hard steps only"},{"label":"You","icon":"ui:user-check","done":true,"sub":"Approve sensitive steps"}]}'></div>`;

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Join the ramharness waitlist",
  description:
    "Join the waitlist for ramharness, the ramya ai agent harness that runs routine steps on raminfer for free. One signup covers Ramya Flow early access too.",
  alternates: { canonical: "/signup" },
};

type SignupProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/** the one place to join the waitlist */
export default async function SignupPage({ searchParams }: SignupProps) {
  // already a member? straight to their place in line
  const member = await getCurrentMember();
  if (member) redirect("/profile");

  const params = await searchParams;
  const googleNotice =
    params.google === "unconfigured" ? "unconfigured" : params.google === "error" ? "error" : null;
  const googleConfigured = supabaseConfigured();

  return (
    <>
      <SiteNav />
      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <p className="hero__kicker">
                  <span className="dot" aria-hidden="true" />
                  Free during the beta
                </p>
                <h1 id="hero-h">Join the ramharness waitlist</h1>
                <p className="hero__lead">
                  ramharness is our agent harness: routine steps run free on raminfer, on your own computer,
                  and only the hard ones go to a low-cost cloud model. One signup covers Ramya Flow too.
                </p>
                <div className="signup">
                  <WaitlistCapsule />
                  {googleConfigured && (
                    <div className="signup__alt">
                      <span className="t-small muted">or</span>
                      <GoogleButton label="Sign up with Google" />
                    </div>
                  )}
                  {googleNotice === "unconfigured" && (
                    <p className="t-small muted">Google sign-up is not set up yet. Use the email form above.</p>
                  )}
                  {googleNotice === "error" && (
                    <p className="t-small muted">Google sign-up did not go through. Use the email form above.</p>
                  )}
                </div>
              </div>
              <div
                className="hero__media signup__media span-6 start-7"
                dangerouslySetInnerHTML={{ __html: LANES }}
              />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter h2="Try raminfer while you wait" line="The engine ramharness runs on is free for Windows and Linux today." />
    </>
  );
}
