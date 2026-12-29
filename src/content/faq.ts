import { pages } from "@/content/site";

type Question = { q: string; a: string; more?: { label: string; href: string } };

// Every answer has to match what the bot does.
export const faq: Question[] = [
  {
    q: "Is it free?",
    a: "Yes, all of it. There's no premium version and nothing is locked behind a vote.",
  },
  {
    q: "What can I play?",
    a: "Type a song name, or paste a YouTube or Spotify link. Songs, albums and playlists all work. Spotify doesn't let bots stream its audio, so Braum finds the same song on YouTube Music. Now and then that's a slightly different version.",
    more: { label: "See all the commands", href: pages.commands.href },
  },
  {
    q: "Which permissions does it need?",
    a: "It has to see your channels, send messages with embeds, react, use emojis from other servers, and join and speak in voice. It doesn't need Administrator. If you added Braum from the old version of this site, it may still have that, and you can take it away.",
  },
  {
    q: "Why did Braum leave the voice channel?",
    a: "He leaves when the last person does, and the queue is cleared. Join a channel and use /play to bring him back.",
  },
  {
    q: "He joined, but I hear nothing. What now?",
    a: "Check that Braum may speak in that channel and that nobody has turned him down or muted him. Then use /stop and /play once more. If it's still quiet, tell me on my Discord server.",
  },
  {
    q: "How does For You pick songs?",
    a: "When the queue runs out, Braum starts YouTube's radio for the last song and plays the first one you haven't heard yet. Songs you add yourself always go first.",
  },
  {
    q: "What does it keep about me?",
    a: "The bot has no database, and your queue and history are gone when he leaves. Its logs do show what was searched for and played, by whom and in which server, so I can find out why something broke.",
  },
  {
    q: "Is it made by Riot?",
    a: "No. I'm a fan who made a music bot for my own server. Braum and League of Legends belong to Riot Games.",
  },
];
