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
  title: "Join the early access list",
  description:
    "Join the ramya ai early access list for invites to the hosted chat beta and early access to Ramya Flow. ramharness itself is out now as a free beta.",
  alternates: { canonical: "/signup" },
};

type SignupProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/** the one place to join the early access list */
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
                  Free to join
                </p>
                <h1 id="hero-h">Join the ramya ai early access list</h1>
                <p className="hero__lead">
                  ramharness, our agent harness, is out now as a free beta: <a className="link" href="/ramharness">get it here</a>.
                  Join the list for invites to our hosted chat beta and early access to Ramya Flow.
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
      <SiteFooter h2="Try ramharness today" line="The agent and the engine it runs on are both free betas." />
    </>
  );
}
