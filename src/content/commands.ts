// The bot's slash commands, in the order people need them. Keep this the same as braum/cogs in the bot.
export const commandGroups = [
  {
    title: "Play something",
    commands: [
      ["play", "Plays a song, album or playlist, or adds it to the queue. Takes a name, or a YouTube or Spotify link."],
      ["pause", "Pauses the song."],
      ["resume", "Carries on where it paused."],
      ["skip", "Goes to the next song."],
      ["stop", "Stops the song."],
      ["nowplaying", "Shows the song and how far along it is."],
      ["volume", "Sets the volume, from 0 to 100."],
    ],
  },
  {
    title: "The queue",
    commands: [
      ["queue", "Shows what's coming up."],
      ["history", "Shows what has already played."],
      ["shuffle", "Mixes up the queue."],
      ["skipto", "Jumps to a song in the queue by its number."],
      ["remove", "Takes a song out of the queue by its number."],
      ["empty", "Clears the queue."],
    ],
  },
  {
    title: "Loops and effects",
    commands: [
      ["loop", "Repeats the song."],
      ["queueloop", "Repeats the whole queue."],
      ["nightcore", "Makes the song faster and higher."],
    ],
  },
  {
    title: "Find music",
    commands: [
      ["search", "Looks for songs on Spotify and lists them."],
      ["trending", "Shows today's trending songs."],
      ["newreleases", "Shows ten new releases."],
    ],
  },
  {
    title: "Braum himself",
    commands: [
      ["join", "Brings Braum to your voice channel."],
      ["leave", "Sends him away."],
      ["invite", "Gives you the link to add him to another server."],
      ["support", "Links to my Discord server."],
      ["vote", "Links to Braum's page on top.gg."],
    ],
  },
] as const;
