import Image from "next/image";
import { clock, type Song } from "@/lib/songs";

// The bot's messages as they look in Discord. These only draw what they're given, so a real player can use them too.

export function BotMessage({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="msg">
      <Image src="/art/mark.png" alt="" width={40} height={40} className="msg-avatar" />
      <div className="msg-main">
        <p className="msg-name">
          Dj Braum ♪ <span>APP</span>
        </p>
        {children}
      </div>
      {aside}
    </div>
  );
}

export function Embed({ title, thumb, foot, tone, children }: { title: string; thumb?: string; foot?: string; tone?: "red"; children?: React.ReactNode }) {
  return (
    <div className="embed" data-tone={tone}>
      <div>
        <p className="embed-title">{title}</p>
        {children}
        {foot ? <p className="embed-foot">{foot}</p> : null}
      </div>
      {thumb ? <Image src={thumb} alt="" width={160} height={160} loading="eager" /> : null}
    </div>
  );
}

export function NowPlaying({ song, elapsed, loop }: { song: Song; elapsed: number; loop?: "Track" | "Queue" }) {
  const fields = [
    ["Name", song.title],
    ["Author", song.artist],
    ["Album", song.album],
    ["Duration Played", `${clock(elapsed)}/${clock(song.seconds)}`],
  ];
  return (
    <Embed title={loop ? `Now Playing (${loop} Loop Enabled)` : "Now Playing"} thumb={song.cover}>
      <dl className="fields">
        {fields.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Embed>
  );
}

export function SongList({ songs }: { songs: Song[] }) {
  return (
    <ol className="songs">
      {songs.map((s) => (
        <li key={s.title}>
          <b>{s.title}</b> - {s.artist}
        </li>
      ))}
    </ol>
  );
}

type ButtonProps = { emoji: string; tone?: "blue" | "green" | "red" | "grey"; children: string } & Omit<React.ComponentProps<"button">, "children">;

export function BotButton({ emoji, tone = "grey", children, ...rest }: ButtonProps) {
  return (
    <button type="button" className="bot-btn" data-tone={tone} {...rest}>
      <span aria-hidden>{emoji}</span> {children}
    </button>
  );
}
