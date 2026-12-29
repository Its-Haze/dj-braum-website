# DJ Braum website

The site for DJ Braum, a free Discord music bot: https://braum.haze.sh. Next.js 16, the same setup as leaguerpc.app.

    npm install
    npm run dev

- Text lives in `src/content` and `src/app/page.tsx`. The demo's songs are in `src/lib/songs.ts`, and they're all made up.
- `src/components/player-card.tsx` only draws the bot's messages. `player-demo.tsx` holds the demo's state, so a real player can reuse the first without the second.
- `src/content/commands.ts` lists the slash commands. Change it when the bot's commands change.
- The invite link is in `src/content/site.ts`. It asks only for the permissions the bot uses.
- The GitHub and Discord icons show total stars and server members on hover. If a lookup fails, only the icon shows. `GITHUB_TOKEN` is optional and only raises GitHub's rate limit.
- Visits are counted with Umami, on braum.haze.sh only.

`DESIGN.md` says what to keep when changing it.
