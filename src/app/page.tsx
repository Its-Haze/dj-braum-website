import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, DiscordIcon, GamepadIcon } from "@/components/icons";
import { InviteButton } from "@/components/invite-button";
import { PlayerDemo } from "@/components/player-demo";
import { Reveal, RevealWords } from "@/components/reveal";
import { faq } from "@/content/faq";
import { links, pages } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { clock, demoSongs } from "@/lib/songs";

const description = "DJ Braum is a free Discord music bot. Play songs, albums and playlists from YouTube and Spotify with /play, and control them with buttons.";

export const metadata = pageMetadata({ path: "/", title: "DJ Braum: free Discord music bot for YouTube and Spotify", description });

const steps = [
  { title: "Add Braum to your server", text: "You need the Manage Server permission there. He doesn't ask for Administrator." },
  { title: "Join a voice channel", text: "Braum comes to the one you're in." },
  { title: "Type /play and a song", text: "Pick one from the list, or paste a link. The buttons show up under the song." },
];

const suite = [
  { name: "League RPC", text: "Your skin, rank and KDA on Discord.", href: links.leagueRpc, tone: "league" },
  { name: "Valorant RPC", text: "Your agent, rank and score.", href: links.valorantRpc, tone: "valorant", shot: { src: "/suite/valorant-in_match_showcase.png", width: 470, height: 163 } },
  { name: "Aion RPC", text: "Your character, class and dungeon.", href: links.aionRpc, tone: "aion", shot: { src: "/suite/aion-status.png", width: 940, height: 326 } },
  { name: "Odyle", text: "Which AION 2 gear lines to keep and swap.", href: links.odyle, tone: "odyle" },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "DJ Braum", url: `${links.site}/` },
    {
      "@type": "SoftwareApplication",
      name: "DJ Braum",
      description,
      url: `${links.site}/`,
      image: `${links.site}/art/mark.png`,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Discord",
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      author: { "@type": "Person", name: "Haze", url: links.haze, sameAs: [links.github] },
    },
  ],
};

export default function Home() {
  const [first, second, third] = demoSongs;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <PlayerDemo>
        <p className="lede rise rise-2">DJ Braum is a free music bot for Discord. Type /play with a song name, or paste a YouTube or Spotify link.</p>
        <div className="actions rise rise-2">
          <InviteButton size="lg" className="glass-btn--ink" />
          <Link href={pages.commands.href} className="quiet-btn">
            See the commands
          </Link>
        </div>
      </PlayerDemo>

      <section id="features" className="block">
        <RevealWords text="The music keeps going" className="display" />
        <p className="section-note">Queue what you want to hear. When it runs out, Braum can take over.</p>
        <div className="bento">
          <Reveal variant="tilt">
            <div className="bento-card" data-tone="teal">
              <ol className="mix" aria-hidden>
                {[first, second, third].map((s, i) => (
                  <li key={s.title}>
                    <Image src={s.cover} alt="" width={96} height={96} />
                    <span>
                      <b>{s.title}</b>
                      {s.artist}
                    </span>
                    {i ? <em>🚀 For You</em> : <span>{clock(s.seconds)}</span>}
                  </li>
                ))}
              </ol>
              <h3>For You</h3>
              <p>Press the button once. After your last song, Braum keeps finding ones that fit it.</p>
            </div>
          </Reveal>
          <Reveal variant="tilt" delay={90}>
            <div className="bento-card" data-tone="pink">
              <div className="paste" aria-hidden>
                <p>
                  <b>/play</b> open.spotify.com/playlist/…
                </p>
                <p>
                  <b>/play</b> youtube.com/watch?v=…
                </p>
                <p>
                  <b>/play</b> that one song from the ad
                </p>
              </div>
              <h3>Paste a link, or don&apos;t</h3>
              <p>Whole playlists and albums work. So does half a song name.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="start" className="block install">
        <div>
          <RevealWords text="Up and running" className="display" />
          <p className="section-note">It takes about a minute, and there&apos;s nothing to set up.</p>
          <InviteButton className="glass-btn--ink" />
        </div>
        <ol>
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="block">
        <RevealWords text="More I've made" className="display" />
        <p className="section-note">Three free apps that show your game on Discord, and a site for AION 2 gear.</p>
        <div className="suite">
          {suite.map((s, i) => (
            <Reveal key={s.name} variant="tilt" delay={i * 90}>
              <a href={s.href} className="suite-card" data-tone={s.tone}>
                <span className="suite-shot">
                  {s.shot ? (
                    <Image {...s.shot} alt="" />
                  ) : s.tone === "odyle" ? (
                    <span className="lookup" aria-hidden>
                      <Image src="/suite/odyle.svg" alt="" width={34} height={34} unoptimized />
                      <span>Character name</span>
                      <b>
                        Find<i> character</i>
                      </b>
                    </span>
                  ) : (
                    <span className="mini" aria-hidden>
                      <Image src="/suite/yuumi.webp" alt="" width={128} height={128} />
                      <span>
                        <b>League of Kittens</b>
                        Ranked Solo/Duo
                        <br />
                        In Game
                        <i>
                          <GamepadIcon className="size-3.5" /> 16:55
                        </i>
                      </span>
                    </span>
                  )}
                </span>
                <h3>
                  {s.name}
                  <ArrowUpRight />
                </h3>
                <p>{s.text}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="faq" className="block faq">
        <RevealWords text="Fair questions" className="display" />
        <div>
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>
                {f.a}
                {f.more ? (
                  <>
                    {" "}
                    <Link href={f.more.href}>{f.more.label}</Link>.
                  </>
                ) : null}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="block">
        <Reveal variant="scale" className="cta">
          <Image src="/art/club.webp" alt="" fill sizes="(min-width: 1160px) 1120px, 100vw" />
          <div>
            <h2 className="display">See you in voice.</h2>
            <p>News, help and feature requests all happen on my Discord server.</p>
            <div className="actions">
              <InviteButton className="glass-btn--light" />
              <a href={links.discord} className="glass-btn glass-btn--ghost">
                <DiscordIcon />
                Join my server
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
