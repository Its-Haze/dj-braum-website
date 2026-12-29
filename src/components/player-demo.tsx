"use client";

import Image from "next/image";
import { useEffect, useReducer, useRef } from "react";
import { FlipText } from "@/components/flip-text";
import { PickChip } from "@/components/pick-chip";
import { BotButton, BotMessage, Embed, NowPlaying, SongList } from "@/components/player-card";
import { links } from "@/content/site";
import { clock, demoSongs as songs } from "@/lib/songs";

const HOLD_SECONDS = 6;

const views = [
  { value: "search", label: "Search" },
  { value: "playing", label: "Playing" },
  { value: "queue", label: "Queue" },
  { value: "foryou", label: "For You" },
] as const;
type View = (typeof views)[number]["value"];
type Reply = "lyrics" | "history" | "queue" | "releases" | "trending" | "foryou-on" | "foryou-off" | "nightcore-on" | "nightcore-off";
type Loop = "Track" | "Queue" | undefined;

type State = {
  index: number;
  elapsed: number;
  held: number;
  history: number[];
  view: View;
  reply?: Reply;
  query: string;
  paused: boolean;
  forYou: boolean;
  loop: Loop;
  nightcore: boolean;
  controls: boolean;
  explore: boolean;
};

const start: State = {
  index: 0,
  elapsed: songs[0].start,
  held: 0,
  history: [],
  view: "playing",
  query: "",
  paused: false,
  forYou: false,
  loop: undefined,
  nightcore: false,
  controls: false,
  explore: false,
};

type Action =
  | { do: "tick"; stay: boolean }
  | { do: "play"; index: number }
  | { do: "next" | "previous" | "nightcore" | "forYou" }
  | { do: "view"; view: View }
  | { do: "set"; to: Partial<State> };

// Like the bot, a new song turns Nightcore off.
const playSong = (s: State, index: number, from = 0): State => ({
  ...s,
  index,
  elapsed: from,
  held: 0,
  history: [...s.history, s.index].slice(-10),
  paused: false,
  nightcore: false,
  reply: undefined,
});

const after = (index: number) => (index + 1) % songs.length;

function reduce(s: State, a: Action): State {
  switch (a.do) {
    case "tick": {
      const elapsed = s.paused ? s.elapsed : s.elapsed + (s.nightcore ? 1.2 : 1);
      if (elapsed >= songs[s.index].seconds) return s.loop === "Track" ? { ...s, elapsed: 0 } : playSong(s, after(s.index));
      if (a.stay || s.paused || s.reply || s.loop || s.nightcore || s.view === "search") return { ...s, elapsed };
      if (s.held + 1 < HOLD_SECONDS) return { ...s, elapsed, held: s.held + 1 };
      const next = after(s.index);
      return playSong(s, next, songs[next].start);
    }
    case "play":
      return { ...playSong(s, a.index), view: "playing", query: "" };
    // Skipping and going back both turn looping off, the same as in the bot.
    case "next":
      return { ...playSong(s, after(s.index)), loop: undefined };
    case "previous": {
      const last = s.history.at(-1);
      return last === undefined ? s : { ...playSong(s, last), history: s.history.slice(0, -1), loop: undefined };
    }
    case "nightcore":
      return { ...s, nightcore: !s.nightcore, reply: s.nightcore ? "nightcore-off" : "nightcore-on" };
    case "forYou":
      return { ...s, forYou: !s.forYou, view: s.forYou ? "playing" : "foryou", reply: s.forYou ? "foryou-off" : "foryou-on" };
    case "view":
      return { ...s, held: 0, view: a.view, forYou: s.forYou || a.view === "foryou", reply: a.view === "foryou" ? "foryou-on" : undefined };
    case "set":
      return { ...s, ...a.to };
  }
}

// The headline, the lights and the player always show the same song.
export function PlayerDemo({ children }: { children: React.ReactNode }) {
  const [s, send] = useReducer(reduce, start);
  const card = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setInterval(() => {
      if (!document.hidden) send({ do: "tick", stay: still || busy.current || !!card.current?.contains(document.activeElement) });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const replying = !!s.reply;
  useEffect(() => {
    if (!replying) return;
    const close = () => send({ do: "set", to: { reply: undefined } });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onPointer = (e: PointerEvent) => {
      if (!(e.target as Element).closest(".reply, .bot-btn, .segmented")) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [replying]);

  const song = songs[s.index];
  const upNext = songs.map((_, i) => songs[(s.index + 1 + i) % songs.length]).slice(0, -1);
  const found = songs.map((x, i) => ({ ...x, i })).filter((x) => `${x.title} ${x.artist} ${x.genre}`.toLowerCase().includes(s.query.trim().toLowerCase()));
  const reply = (r: Reply) => () => send({ do: "set", to: { reply: s.reply === r ? undefined : r } });

  const replies: Record<Reply, () => React.ReactNode> = {
    lyrics: () => (
      <Embed title={song.title} thumb={song.cover}>
        {song.lyrics.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </Embed>
    ),
    history: () => (
      <Embed title={s.history.length ? "History (Latest song on top)" : "The history is currently empty."}>
        <SongList songs={[...new Set([...s.history].reverse())].map((i) => songs[i])} />
      </Embed>
    ),
    queue: () => (
      <Embed title="Queue" thumb={upNext[0].cover}>
        <SongList songs={upNext} />
      </Embed>
    ),
    releases: () => (
      <Embed title="New Releases">
        <SongList songs={[songs[3], songs[1], songs[4]]} />
      </Embed>
    ),
    trending: () => (
      <Embed title="Trending">
        <SongList songs={[songs[1], songs[0], songs[2]]} />
      </Embed>
    ),
    "foryou-on": () => (
      <Embed title="For You is on">
        <p>Braum will automatically queue recommendations based on what you&apos;re listening to. Your queued songs always take priority.</p>
      </Embed>
    ),
    "foryou-off": () => <Embed title="For You is off" tone="red" />,
    "nightcore-on": () => (
      <Embed title="Nightcore is on">
        <p>Faster and higher, until the next song.</p>
      </Embed>
    ),
    "nightcore-off": () => <Embed title="Nightcore is off" tone="red" />,
  };

  return (
    <>
      <section className="hero">
        <h1 className="display">
          <span className="sr-only">Braum plays music in your Discord</span>
          <span className="rise">
            <FlipText text="Braum plays" intro="Braum" />{" "}
            <PickChip songs={songs} index={s.index} onNext={() => send({ do: "next" })} />
          </span>
          <span className="rise rise-1">
            <FlipText text="in your Discord" offset={10} />
          </span>
        </h1>
        {children}
      </section>

      <section
        className="stage rise rise-3"
        aria-label="Try the player"
        onPointerEnter={(e) => (busy.current = e.pointerType === "mouse")}
        onPointerLeave={() => (busy.current = false)}
      >
        <div className="stage-art" aria-hidden>
          <Image src="/art/club.webp" alt="" width={1280} height={731} sizes="(min-width: 1160px) 1120px, 100vw" quality={92} loading="eager" fetchPriority="high" />
          {songs.map((x, i) => (
            <span key={x.genre} className="stage-light" style={{ "--light": x.light } as React.CSSProperties} data-on={i === s.index} />
          ))}
        </div>

        <div className="player" ref={card}>
          {s.view === "search" ? (
            <div className="search">
              <ul aria-label="Songs">
                {found.map((x) => (
                  <li key={x.title}>
                    <button type="button" onClick={() => send({ do: "play", index: x.i })}>
                      {x.title} - {x.artist} - {clock(x.seconds)}
                    </button>
                  </li>
                ))}
                {found.length ? null : <li className="search-none">This demo only knows five songs. The bot finds the rest.</li>}
              </ul>
              <label>
                <b>/play</b>
                <span>search</span>
                <input value={s.query} onChange={(e) => send({ do: "set", to: { query: e.target.value } })} placeholder="Type a song" autoComplete="off" spellCheck={false} />
              </label>
            </div>
          ) : (
            <BotMessage>
              {s.view === "queue" ? (
                <Embed title={s.loop === "Queue" ? "Queue (Queue Loop Enabled)" : "Queue"} thumb={upNext[0].cover} foot="Note: A max of 20 tracks are displayed in the queue.">
                  <SongList songs={upNext} />
                </Embed>
              ) : (
                <>
                  <NowPlaying song={song} elapsed={s.elapsed} loop={s.loop} />
                  <div className="bot-row">
                    <BotButton emoji="⏮️" tone="blue" disabled={!s.history.length} onClick={() => send({ do: "previous" })}>
                      Previous
                    </BotButton>
                    <BotButton emoji={s.paused ? "▶️" : "⏸️"} tone="blue" onClick={() => send({ do: "set", to: { paused: !s.paused } })}>
                      {s.paused ? "Resume" : "Pause"}
                    </BotButton>
                    <BotButton emoji="⏭️" tone="blue" onClick={() => send({ do: "next" })}>
                      Skip
                    </BotButton>
                    <BotButton emoji="🚀" tone={s.forYou ? "green" : "grey"} aria-pressed={s.forYou} onClick={() => send({ do: "forYou" })}>
                      For You
                    </BotButton>
                    <BotButton emoji="🔧" tone={s.controls ? "green" : "grey"} aria-expanded={s.controls} onClick={() => send({ do: "set", to: { controls: !s.controls, explore: false } })}>
                      Controls
                    </BotButton>
                    <BotButton emoji="🔍" tone={s.explore ? "green" : "red"} aria-expanded={s.explore} onClick={() => send({ do: "set", to: { explore: !s.explore, controls: false } })}>
                      Explore
                    </BotButton>
                    {s.controls ? (
                      <>
                        <BotButton emoji="🔄" tone={s.loop === "Track" ? "green" : "grey"} aria-pressed={s.loop === "Track"} onClick={() => send({ do: "set", to: { loop: s.loop === "Track" ? undefined : "Track" } })}>
                          Loop Track
                        </BotButton>
                        <BotButton emoji="🔁" tone={s.loop === "Queue" ? "green" : "grey"} aria-pressed={s.loop === "Queue"} onClick={() => send({ do: "set", to: { loop: s.loop === "Queue" ? undefined : "Queue" } })}>
                          Loop Queue
                        </BotButton>
                        <BotButton emoji="🌙" tone={s.nightcore ? "green" : "grey"} aria-pressed={s.nightcore} onClick={() => send({ do: "nightcore" })}>
                          Nightcore
                        </BotButton>
                      </>
                    ) : null}
                    {s.explore ? (
                      <>
                        <BotButton emoji="📜" onClick={reply("lyrics")}>
                          Lyrics
                        </BotButton>
                        <BotButton emoji="📖" onClick={reply("history")}>
                          History
                        </BotButton>
                        <BotButton emoji="📜" onClick={reply("queue")}>
                          Queue
                        </BotButton>
                        <BotButton emoji="🆕" onClick={reply("releases")}>
                          New Releases
                        </BotButton>
                        <BotButton emoji="🔥" onClick={reply("trending")}>
                          Trending
                        </BotButton>
                        <a href={links.leagueRpc} className="bot-btn" data-tone="grey">
                          <span aria-hidden>🎮</span> League RPC
                        </a>
                      </>
                    ) : null}
                  </div>
                </>
              )}
            </BotMessage>
          )}

          <div aria-live="polite">
            {s.reply ? (
              <div className="reply" key={s.reply}>
                <BotMessage
                  aside={
                    <button type="button" className="reply-close" aria-label="Close" onClick={() => send({ do: "set", to: { reply: undefined } })}>
                      ×
                    </button>
                  }
                >
                  {replies[s.reply]()}
                </BotMessage>
              </div>
            ) : null}
          </div>
        </div>

        <div className="stage-foot">
          <div className="segmented" role="radiogroup" aria-label="What the bot shows">
            {views.map((v) => (
              <label key={v.value}>
                <input type="radio" name="view" value={v.value} checked={s.view === v.value} onChange={() => send({ do: "view", view: v.value })} />
                <span>{v.label}</span>
              </label>
            ))}
          </div>
        </div>
      </section>
      <p className="stage-note">Press any button. They do the same things in your server, with real songs and sound.</p>
    </>
  );
}
