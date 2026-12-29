import { InviteButton } from "@/components/invite-button";
import { commandGroups } from "@/content/commands";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/commands",
  title: "DJ Braum commands",
  description: "The slash commands of the DJ Braum music bot: play, queue, loop, nightcore and the rest.",
});

export default function Commands() {
  return (
    <>
      <section className="hero">
        <h1 className="display">The commands</h1>
        <p className="lede">You really only need /play. The buttons under each song cover most of the rest.</p>
        <div className="actions">
          <InviteButton size="lg" className="glass-btn--ink" />
        </div>
      </section>
      {commandGroups.map((g) => (
        <section key={g.title} className="guide">
          <h2>{g.title}</h2>
          <dl className="commands">
            {g.commands.map(([name, text]) => (
              <div key={name}>
                <dt>/{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <p className="stage-note">To control the music, be in the same voice channel as Braum.</p>
    </>
  );
}
