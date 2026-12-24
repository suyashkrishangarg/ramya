import type { Metadata } from "next";
import { EMAIL, HARNESS_GITHUB } from "@/components/site/chrome";
import { PageHero, PixelNav, PixelFooter } from "@/components/pixel/chrome";

export const metadata: Metadata = {
  title: "ramharness privacy",
  description: "What ramharness keeps on your computer, what it sends and to whom. It has no telemetry and no account.",
  alternates: { canonical: "/ramharness/privacy" },
};

/* Every line is checked against the ramharness source; change them together. */
const PARTS: { title: string; body: string }[] = [
  {
    title: "Nothing is sent to us",
    body: "ramharness has no telemetry, no analytics and no account. We do not receive your prompts, your files, your keys or how you use it.",
  },
  {
    title: "What goes to the model you choose",
    body: "Your messages, and what the agent reads to answer them (such as files, command output and pictures you add), go to the provider you picked in Settings. That provider's own privacy policy applies. With a model on your own computer, through raminfer or Ollama, they stay there.",
  },
  {
    title: "What stays on your computer",
    body: "Chats, the agent's notes and settings are files in the .ramharness folder of your home folder. Files you add to a chat are copied into a .ramharness-files folder where that chat works. Deleting a chat, or these folders, removes them. Very long command outputs are kept in .ramharness/outputs; files there older than seven days are deleted when you next start a chat, not with the chat they came from. The desktop app keeps API keys in your system's own key store, and Settings removes them. If you use your ChatGPT plan, its sign-in is kept in the .ramharness folder, in a file only your user account can read. Signing out deletes the sign-in and ends it at OpenAI; the account's email address stays in the file for next time.",
  },
  {
    title: "Other addresses it contacts",
    body: "It asks GitHub whether there is a newer version, which you can turn off in the terminal and in VS Code. It asks your providers for their list of models. The agent can search the web, and open the pages it found, without asking you: the search service sees the words of the search, and the page sees the visit. A page that arrives almost empty is opened through Jina Reader, which then sees its address. You can be asked first, or turn searching off, with a permission rule for WebSearch. Connectors and plugins you add contact the services they are made for.",
  },
  {
    title: "Tools installed beside it",
    body: "The Windows installer and install.sh also set up trail, which other people make and which has its own policies. The install scripts leave it out with --no-deps, or -NoDependencies on Windows.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PixelNav current="ramharness" />
      <main id="main">
        <PageHero
          kicker="ramharness"
          title="Your work"
          accent="stays yours."
          lead="What ramharness keeps, what it sends and to whom, in plain words."
        />
        <section className="px-section px-tint" aria-label="Privacy">
          <div className="px-wrap px-prose">
            {PARTS.map((p) => (
              <div className="px-open" key={p.title}>
                <h2 className="px-h3">{p.title}</h2>
                <p>{p.body}</p>
              </div>
            ))}
            <p className="px-small">
              Updated on 24 December 2026. The <a href={HARNESS_GITHUB}>source is open</a>, so you can check all of it. Questions:{" "}
              <a href={EMAIL}>write to us</a>.
            </p>
          </div>
        </section>
      </main>
      <PixelFooter title="Or just try it." line="ramharness is a free open beta. Your feedback shapes what ships next." />
    </>
  );
}
