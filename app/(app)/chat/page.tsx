import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SiteFooter, SiteNav } from "@/components/site/shell";
import { EMAIL } from "@/components/site/chrome";
import { getCurrentMember } from "@/lib/member";
import { hasChatAccess } from "@/lib/chat-access";
import { ChatClient } from "@/components/chat/chat-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Chat beta",
  robots: { index: false, follow: false },
};

/** invite-only chat beta: the gate is on the server, never client-only */
export default async function ChatPage() {
  const member = await getCurrentMember();
  if (!member) redirect("/signup?next=/chat");

  const allowed = await hasChatAccess(member.email);
  if (!allowed) {
    return (
      <>
        <SiteNav member />
        <main id="top">
          <section className="hero hero--statement" data-enter aria-labelledby="hero-h">
            <div className="wrap">
              <div className="hero-text hero__in">
                <div>
                  <p className="hero__kicker">Chat beta</p>
                  <h1 id="hero-h">The chat beta is invite-only for now</h1>
                  <p className="hero__lead">
                    You are on the ramya ai list, but not on the chat beta yet. We let a few people in at a time
                    while we tune the agent.
                  </p>
                  <div className="btn-row">
                    <a className="btn btn--primary" href={`${EMAIL}?subject=Chat%20beta%20access`}>Ask for access</a>
                    <a className="btn btn--secondary" href="/profile">Back to your place in line</a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter h2="Try raminfer while you wait" line="It runs the same open models on your own computer, free." />
      </>
    );
  }

  return (
    <>
      <SiteNav member />
      <main id="top" className="chat-main">
        <ChatClient email={member.email} name={member.name ?? null} />
      </main>
    </>
  );
}
