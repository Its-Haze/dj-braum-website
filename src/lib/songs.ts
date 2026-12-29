export type Song = {
  genre: string;
  title: string;
  artist: string;
  album: string;
  seconds: number;
  cover: string;
  lyrics: string[];
};

// Made-up songs, so the demo needs nobody's cover art or lyrics.
// `start` is where the demo joins in, and `light` colours the club.
export const demoSongs: (Song & { start: number; light: string })[] = [
  {
    genre: "lofi",
    title: "Cold Hands, Warm Poro",
    artist: "Freljord Study Club",
    album: "Snow Day",
    seconds: 161,
    start: 42,
    light: "#6f7dff",
    cover: "/art/cover-lofi.webp",
    lyrics: ["Snow on the window, tea going cold", "One small poro asleep on my notes"],
  },
  {
    genre: "K-pop",
    title: "Poro Pop",
    artist: "SN4X",
    album: "First Fluff",
    seconds: 188,
    start: 65,
    light: "#ff5fc4",
    cover: "/art/cover-kpop.webp",
    lyrics: ["Fluff, fluff, step to the left", "One more snack and I'm out of breath"],
  },
  {
    genre: "metal",
    title: "Door to the Face",
    artist: "Unbreakable",
    album: "Four Hits",
    seconds: 252,
    start: 118,
    light: "#ff5a36",
    cover: "/art/cover-metal.webp",
    lyrics: ["I took the door right off the wall", "Now it's a shield, get behind it, all"],
  },
  {
    genre: "techno",
    title: "Winter's Bassline",
    artist: "Glacial Fissure",
    album: "Minus Forty",
    seconds: 326,
    start: 204,
    light: "#22e0c8",
    cover: "/art/cover-techno.webp",
    lyrics: ["(no words, just the kick drum)"],
  },
  {
    genre: "jazz",
    title: "Moustache in Blue",
    artist: "The Gentle Giants",
    album: "After Hours",
    seconds: 227,
    start: 91,
    light: "#ffb13d",
    cover: "/art/cover-jazz.webp",
    lyrics: ["Comb it slow and curl the end", "Every stranger's just a friend"],
  },
];

export const clock = (total: number) => `${Math.floor(total / 60)}:${String(Math.floor(total) % 60).padStart(2, "0")}`;
